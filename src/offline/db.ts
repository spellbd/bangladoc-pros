
import Dexie, { Table } from 'dexie';
import { Correction, IgnoredWord } from '@/utils/types';

export class BanglaDocProDB extends Dexie {
  corrections!: Table<Correction>;
  ignoredWords!: Table<IgnoredWord>;

  constructor() {
    super('BanglaDocProDB');
    // Fix: Cast `this` to `any` to work around a potential type definition issue with Dexie.
    (this as any).version(1).stores({
      corrections: '++id, &[originalWord+correctedWord]',
      ignoredWords: '++id, &word',
    });
  }

  async addCorrection(originalWord: string, correctedWord: string) {
    const existing = await this.corrections
      .where({ originalWord, correctedWord })
      .first();

    if (existing && existing.id) {
      await this.corrections.update(existing.id, { count: existing.count + 1 });
    } else {
      await this.corrections.add({
        originalWord,
        correctedWord,
        count: 1,
      });
    }
  }
  
  async getOfflineSuggestions(word: string): Promise<string[]> {
    const suggestions = await this.corrections
        .where('originalWord').equals(word)
        .sortBy('count');
    
    return suggestions.reverse().map(s => s.correctedWord);
  }

  async addIgnoredWord(word: string) {
    await this.ignoredWords.put({ word });
  }

  async isIgnored(word: string): Promise<boolean> {
    const count = await this.ignoredWords.where('word').equals(word).count();
    return count > 0;
  }
  
  async clearData() {
    await Promise.all([this.corrections.clear(), this.ignoredWords.clear()]);
  }
}

export const db = new BanglaDocProDB();