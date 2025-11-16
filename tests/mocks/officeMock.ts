
import { vi } from 'vitest';

// A simplified, stateful mock of the Word object model
const createWordMock = () => {
  let _idCounter = 0;
  const mockRanges: Record<string, { _Id: string; text: string; style: string }> = {};

  const addRange = (text: string) => {
    const _Id = `rId${_idCounter++}`;
    mockRanges[_Id] = { _Id, text, style: 'Normal' };
    return mockRanges[_Id];
  };

  const getRangeById = (id: string) => mockRanges[id];
  const getAllRanges = () => Object.values(mockRanges);

  // Initial state
  addRange('This is the first paragraph with a speling mistake.');
  addRange('This paragraph has  double spaces.');

  const mockContext = {
    document: {
      body: {
        paragraphs: {
          items: getAllRanges().map(r => ({
            getRange: () => ({
              _Id: r._Id,
              text: r.text,
              load: vi.fn(),
            }),
          })),
          load: vi.fn(),
        },
      },
      getRanges: () => ({
        items: getAllRanges().map(r => ({
          _Id: r._Id,
          text: r.text,
          style: r.style,
          insertText: vi.fn((newText, location) => {
             if (location === 'Replace') {
                r.text = newText;
             }
          }),
        })),
        load: vi.fn(),
      }),
    },
    sync: vi.fn(() => Promise.resolve()),
  };

  const Word = {
    run: vi.fn(async (callback) => {
      await callback(mockContext);
      return Promise.resolve();
    }),
    InsertLocation: {
        replace: 'Replace'
    }
  };

  return { Word, mockContext, mockRanges, addRange, getRangeById };
};


export const mockOffice = () => {
    const { Word, mockContext } = createWordMock();
    // Fix: Use `globalThis` instead of `global` for broader environment compatibility (Node, jsdom, browser).
    (globalThis as any).Word = Word as any;
    (globalThis as any).Office = {
        onReady: vi.fn((callback) => callback({host: 'Word'})),
        HostType: {
            Word: 'Word'
        }
    } as any;
    return { Word, mockContext };
};