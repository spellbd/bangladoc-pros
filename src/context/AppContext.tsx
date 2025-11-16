import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { SpellingError, StructuralIssue, AppNotification } from '@/utils/types';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useWordDocument } from '@/hooks/useOffice';
import { checkSpelling, checkStructure } from '@/utils/analysisEngine';
import { db } from '@/offline/db';

interface AppContextType {
  isOnline: boolean;
  isLoading: boolean;
  spellingErrors: SpellingError[];
  structuralIssues: StructuralIssue[];
  notification: AppNotification | null;
  runAnalysis: () => Promise<void>;
  clearResults: () => void;
  replaceWord: (errorId: string, newWord: string) => Promise<void>;
  ignoreWord: (word: string) => Promise<void>;
  executeFix: (issueId: string) => Promise<void>;
  showNotification: (notification: AppNotification) => void;
  hideNotification: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const isOnline = useOnlineStatus();
  const [isLoading, setIsLoading] = useState(false);
  const [spellingErrors, setSpellingErrors] = useState<SpellingError[]>([]);
  const [structuralIssues, setStructuralIssues] = useState<StructuralIssue[]>([]);
  const [notification, setNotification] = useState<AppNotification | null>(null);
  const { replaceTextInDocument, getParagraphsWithRanges } = useWordDocument();

  const showNotification = useCallback((notif: AppNotification) => {
    setNotification(notif);
  }, []);

  const hideNotification = useCallback(() => {
    setNotification(null);
  }, []);

  const clearResults = useCallback(() => {
    setSpellingErrors([]);
    setStructuralIssues([]);
  }, []);

  const runAnalysis = useCallback(async () => {
    setIsLoading(true);
    clearResults();
    try {
      const paragraphs = await getParagraphsWithRanges();
      if (paragraphs.length === 0) {
        showNotification({ message: 'Document has no text to analyze. Please add content and try again.', type: 'info' });
        return;
      }
      const [spellErrors, structIssues] = await Promise.all([
        checkSpelling(paragraphs, isOnline),
        checkStructure(paragraphs)
      ]);
      setSpellingErrors(spellErrors);
      setStructuralIssues(structIssues);
      const totalIssues = spellErrors.length + structIssues.length;
      showNotification({ message: `Analysis complete. Found ${totalIssues} potential issues.`, type: 'success'});
    } catch (error) {
      console.error("Error during analysis:", error);
      showNotification({ message: (error as Error).message || 'An unknown error occurred during analysis.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  }, [getParagraphsWithRanges, isOnline, clearResults, showNotification]);

  const replaceWord = useCallback(async (errorId: string, newWord: string) => {
    try {
      const error = spellingErrors.find(e => e.id === errorId);
      if (!error) throw new Error("Could not find the original error to replace.");

      await replaceTextInDocument(error.rangeAddress, newWord);
      await db.addCorrection(error.word, newWord);
      setSpellingErrors(prev => prev.filter(e => e.id !== errorId));
      showNotification({ message: `"${error.word}" replaced with "${newWord}".`, type: 'success' });
    } catch (error) {
        console.error("Error replacing word:", error);
        showNotification({ message: (error as Error).message || 'Failed to replace word.', type: 'error' });
    }
  }, [spellingErrors, replaceTextInDocument, showNotification]);

  const ignoreWord = useCallback(async (word: string) => {
    try {
        await db.addIgnoredWord(word);
        setSpellingErrors(prev => prev.filter(e => e.word !== word));
        showNotification({ message: `"${word}" will be ignored in the future.`, type: 'info' });
    } catch (error) {
        console.error("Error ignoring word:", error);
        showNotification({ message: 'Failed to add word to ignore list.', type: 'error' });
    }
  }, [showNotification]);
  
  const executeFix = useCallback(async (issueId: string) => {
    try {
        const issue = structuralIssues.find(i => i.id === issueId);
        if (!issue) throw new Error("Could not find the issue to fix.");

        await issue.fixAction();
        setStructuralIssues(prev => prev.filter(i => i.id !== issueId));
        showNotification({ message: `Applied fix: "${issue.description}"`, type: 'success' });
    } catch (error) {
        console.error("Error executing fix:", error);
        showNotification({ message: (error as Error).message || 'Failed to apply the fix.', type: 'error' });
    }
  }, [structuralIssues, showNotification]);

  const value: AppContextType = {
    isOnline,
    isLoading,
    spellingErrors,
    structuralIssues,
    notification,
    runAnalysis,
    clearResults,
    replaceWord,
    ignoreWord,
    executeFix,
    showNotification,
    hideNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};