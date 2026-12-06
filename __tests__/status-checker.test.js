import {
  checkRow,
  checkColumn,
  checkDiagonal,
  isGameOver,
} from "../status-checker.js";

test("returns true when X fills all three squares in a row", () => {
  const board = [
    ["X", "X", "X"],
    ["_", "O", "_"],
    ["O", "_", "_"],
  ];

  expect(checkRow(board, "X", 0)).toBe(true);
});

test("returns true when O fills all three squares in a column", () => {
  const board = [
    ["X", "O", "_"],
    ["_", "O", "X"],
    ["X", "O", "_"],
  ];

  expect(checkColumn(board, "O", 1)).toBe(true);
});

test("returns true when X fills a diagonal", () => {
  const board = [
    ["X", "_", "_"],
    ["O", "X", "_"],
    ["O", "_", "X"],
  ];

  expect(checkDiagonal(board, "X")).toBe(true);
});
