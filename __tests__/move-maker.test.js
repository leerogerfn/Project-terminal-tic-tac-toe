import { jest } from '@jest/globals';
import { makeMove } from '../move-maker.js';

describe('makeMove', () => {
    let board;

    beforeEach(() => {
        board = [
            ['_', '_', '_'],
            ['_', '_', '_'],
            ['_', '_', '_']
        ];
    });

    test('places alternating players in empty squares', () => {
        expect(makeMove(board, '1,1', 'X')).toBe(true);
        expect(makeMove(board, '1,2', 'O')).toBe(true);
        expect(board[0]).toEqual(['X', 'O', '_']);
    });

    test('rejects a move to an occupied square without changing it', () => {
        const tryAgain = jest.spyOn(console, 'log').mockImplementation(() => {});
        makeMove(board, '2,2', 'X');

        expect(makeMove(board, '2,2', 'O')).toBe(false);
        expect(board[1][1]).toBe('X');
        expect(tryAgain).toHaveBeenCalledWith('Try again...');

        tryAgain.mockRestore();
    });

    test('rejects malformed moves without throwing', () => {
        expect(makeMove(board, '2-1', 'X')).toBe(false);
        expect(makeMove(board, undefined, 'X')).toBe(false);
        expect(board.flat().every(square => square === '_')).toBe(true);
    });
});
