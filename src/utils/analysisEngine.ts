
import { getGeminiSpellingSuggestions } from '@/api/geminiService';
import { db } from '@/offline/db';
import { useWordDocument, ParagraphWithRange } from '@/hooks/useOffice';
import { SpellingError, StructuralIssue } from './types';
import { v4 as uuidv4 } from 'uuid'; // Simple unique ID generation

// Mock uuid for testing if needed
const v4 = uuidv4;

// Simple Bangla word regex (may need improvement for complex cases)
const BANGLA_WORD_REGEX = /[\u0980-\u09FF][\u0980-\u09FF\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF]*/g;

export const checkSpelling = async (paragraphs: ParagraphWithRange[], isOnline: boolean): Promise<SpellingError[]> => {
    const allWords = paragraphs.flatMap(p => p.text.match(BANGLA_WORD_REGEX) || []);
    const uniqueWords = [...new Set(allWords)];

    const wordsToCheck = [];
    for (const word of uniqueWords) {
        if (!(await db.isIgnored(word))) {
            wordsToCheck.push(word);
        }
    }
    
    let suggestionsMap: Record<string, string[]> = {};

    if (isOnline) {
        suggestionsMap = await getGeminiSpellingSuggestions(wordsToCheck);
    }
    
    // Fallback or supplement with offline data
    for (const word in suggestionsMap) {
        const offlineSuggestions = await db.getOfflineSuggestions(word);
        const combined = [...suggestionsMap[word], ...offlineSuggestions];
        suggestionsMap[word] = [...new Set(combined)]; // Unique suggestions
    }
    // Check for words Gemini missed but we have offline data for
    for (const word of wordsToCheck) {
        if (!suggestionsMap[word]) {
            const offlineSuggestions = await db.getOfflineSuggestions(word);
            if (offlineSuggestions.length > 0) {
                suggestionsMap[word] = offlineSuggestions;
            }
        }
    }


    const errors: SpellingError[] = [];
    paragraphs.forEach(p => {
        const wordsInPara = p.text.match(BANGLA_WORD_REGEX) || [];
        wordsInPara.forEach(word => {
            if (suggestionsMap[word]) {
                errors.push({
                    id: v4(),
                    word,
                    context: getContextSnippet(p.text, word),
                    suggestions: suggestionsMap[word],
                    rangeAddress: p.rangeAddress // In a real app, we'd need to find the specific word's range
                });
            }
        });
    });

    return errors;
};

export const checkStructure = async (paragraphs: ParagraphWithRange[]): Promise<StructuralIssue[]> => {
    const issues: StructuralIssue[] = [];
    const { applyStyleToRange, replaceTextInDocument } = useWordDocument();

    paragraphs.forEach(p => {
        // Example check: Double spaces
        if (p.text.includes('  ')) {
            issues.push({
                id: v4(),
                type: 'SPACING',
                description: 'Remove double spaces',
                details: `Found consecutive spaces in paragraph starting with: "${p.text.substring(0, 30)}..."`,
                rangeAddress: p.rangeAddress,
                fixAction: async () => {
                    const correctedText = p.text.replace(/ +/g, ' ');
                    await replaceTextInDocument(p.rangeAddress, correctedText);
                }
            });
        }

        // Example check: Long paragraph
        if (p.text.split(' ').length > 150) {
             issues.push({
                id: v4(),
                type: 'LONG_PARAGRAPH',
                description: 'Potentially long paragraph',
                details: `This paragraph has over 150 words. Consider splitting it.`,
                rangeAddress: p.rangeAddress,
                fixAction: async () => { /* No automatic fix, just a suggestion */ }
            });
        }
    });

    return issues;
};


function getContextSnippet(text: string, word: string, window = 15): string {
    const index = text.indexOf(word);
    if (index === -1) return '';

    const start = Math.max(0, index - window);
    const end = Math.min(text.length, index + word.length + window);

    return text.substring(start, end);
}
