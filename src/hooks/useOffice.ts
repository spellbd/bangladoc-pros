// Fix: Corrected the TypeScript reference for Office Add-in types to "office-js". This resolves errors for undefined 'Word' objects.
/// <reference types="office-js" />
// Fix: Imported the 'React' namespace to resolve errors with React hooks (useState, useEffect).
import React, { useCallback } from 'react';
/* global Word, OfficeExtension */

export interface ParagraphWithRange {
  text: string;
  rangeAddress: string;
}

const getOfficeErrorMessage = (error: any): string => {
    if (typeof error === 'object' && error !== null && 'code' in error) {
        console.error("Office API Error:", JSON.stringify(error));
        switch (error.code) {
            case 'ItemNotFound':
                return 'The item could not be found in the document. It may have been deleted.';
            case 'PermissionDenied':
                return 'Permission denied. The document might be protected.';
            case 'GeneralException':
            case 'ApiNotAvailable':
                return 'An unexpected error occurred while interacting with the document.';
            default:
                return error.message || 'An unknown Office API error occurred.';
        }
    }
    return (error as Error).message || 'An unknown error occurred.';
}

export const useWordDocument = () => {

  const getParagraphsWithRanges = useCallback(async (): Promise<ParagraphWithRange[]> => {
    try {
      return await Word.run(async (context) => {
        const paragraphs = context.document.body.paragraphs;
        paragraphs.load("items");
        await context.sync();
        
        const paragraphData: ParagraphWithRange[] = [];
        for (const para of paragraphs.items) {
          const range = para.getRange();
          range.load('text, _Id');
          await context.sync();
          
          const rangeAddress = `!${range._Id}`;
          
          if (range.text.trim().length > 0) {
            paragraphData.push({ text: range.text, rangeAddress });
          }
        }
        return paragraphData;
      });
    } catch (error) {
      console.error('Error getting paragraphs:', error);
      throw new Error(getOfficeErrorMessage(error));
    }
  }, []);

  const replaceTextInDocument = useCallback(async (rangeAddress: string, newText: string) => {
    try {
      await Word.run(async (context) => {
        const rangeId = rangeAddress.substring(1);
        const ranges = context.document.getRanges();
        ranges.load('items/_Id'); // Only load the ID for efficiency
        await context.sync();
        
        const targetRange = ranges.items.find(r => r._Id === rangeId);
        if (targetRange) {
          targetRange.insertText(newText, Word.InsertLocation.replace);
          await context.sync();
        } else {
            throw new Error(`The text to replace could not be found. It may have been changed or deleted.`);
        }
      });
    } catch (error) {
      console.error('Error replacing text:', error);
      throw new Error(getOfficeErrorMessage(error));
    }
  }, []);

  const applyStyleToRange = useCallback(async (rangeAddress: string, styleName: string) => {
     try {
      await Word.run(async (context) => {
        const rangeId = rangeAddress.substring(1);
        const ranges = context.document.getRanges();
        ranges.load('items/_Id');
        await context.sync();
        
        const targetRange = ranges.items.find(r => r._Id === rangeId);
        if (targetRange) {
          targetRange.style = styleName;
          await context.sync();
        } else {
            throw new Error(`The text to style could not be found. It may have been changed or deleted.`);
        }
      });
    } catch (error) {
      console.error(`Error applying style ${styleName}:`, error);
      throw new Error(getOfficeErrorMessage(error));
    }
  }, []);

  return { getParagraphsWithRanges, replaceTextInDocument, applyStyleToRange };
};

export const useOnlineStatus = () => {
    // This hook should ideally use state and event listeners for real-time updates,
    // but for this scope, a direct check is sufficient.
    const [isOnline, setIsOnline] = React.useState(navigator.onLine);

    React.useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return isOnline;
}