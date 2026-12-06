import { validateMove, makeMove } from "../move-maker";

test("returns true for a valid move", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(validateMove("1,2", board)).toBe(true);
});

test("returns false for a invalid move", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(validateMove("0,1", board)).toBe(false);
});

test("returns false if the selected square is occupied", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(validateMove("1,1", board)).toBe(false);
});

test("updates the board when the move is valid", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(makeMove(board, "1,2", "0")).toBe(true);
  expect(board[0][1]).toBe("0");
});

test("returns false if the move is invalid", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(makeMove(board, "0,1", "0")).toBe(false);
});

test("returns false for a move with a hyphen", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(validateMove("2-1", board)).toBe(false);
});

test("returns false for a move with three numbers", () => {
  const board = [
    ["X", "_", "_"],
    ["_", "X", "_"],
    ["0", "0", "X"],
  ];

  expect(validateMove("1,2,3", board)).toBe(false);
});
