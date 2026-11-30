export type SudokuSize = 5 | 6 | 9
export type SudokuBoard = number[][]

export interface SudokuPuzzle {
  size: SudokuSize
  puzzle: SudokuBoard
  solution: SudokuBoard
  clues: number
}

interface BoxShape {
  rows: number
  columns: number
}

const BOX_SHAPES: Record<SudokuSize, BoxShape | null> = {
  5: null,
  6: { rows: 2, columns: 3 },
  9: { rows: 3, columns: 3 },
}

const CLUE_TARGETS: Record<SudokuSize, number> = {
  5: 13,
  6: 20,
  9: 40,
}

const random = (max: number): number => Math.floor(Math.random() * max)

const shuffled = <T>(values: T[]): T[] => {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = random(index + 1)
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

const copyBoard = (board: SudokuBoard): SudokuBoard => board.map((row) => [...row])

const isSupportedSize = (size: number): size is SudokuSize => size === 5 || size === 6 || size === 9

const isValidShape = (board: SudokuBoard, size: SudokuSize): boolean =>
  board.length === size && board.every((row) => row.length === size)

const boxIndex = (row: number, column: number, size: SudokuSize): number => {
  const shape = BOX_SHAPES[size]
  if (!shape) return 0
  return Math.floor(row / shape.rows) * Math.floor(size / shape.columns) + Math.floor(column / shape.columns)
}

const canPlace = (
  board: SudokuBoard,
  row: number,
  column: number,
  value: number,
  size: SudokuSize,
): boolean => {
  for (let index = 0; index < size; index += 1) {
    if (board[row][index] === value || board[index][column] === value) return false
  }

  const shape = BOX_SHAPES[size]
  if (shape) {
    const startRow = Math.floor(row / shape.rows) * shape.rows
    const startColumn = Math.floor(column / shape.columns) * shape.columns
    for (let currentRow = startRow; currentRow < startRow + shape.rows; currentRow += 1) {
      for (let currentColumn = startColumn; currentColumn < startColumn + shape.columns; currentColumn += 1) {
        if (board[currentRow][currentColumn] === value) return false
      }
    }
  }
  return true
}

const findEmptyCell = (board: SudokuBoard, size: SudokuSize): [number, number] | null => {
  let best: [number, number] | null = null
  let fewestCandidates = size + 1
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      if (board[row][column] !== 0) continue
      let candidateCount = 0
      for (let value = 1; value <= size; value += 1) {
        if (canPlace(board, row, column, value, size)) candidateCount += 1
      }
      if (candidateCount < fewestCandidates) {
        fewestCandidates = candidateCount
        best = [row, column]
        if (candidateCount === 1) return best
      }
    }
  }
  return best
}

const fillBoard = (board: SudokuBoard, size: SudokuSize): boolean => {
  const cell = findEmptyCell(board, size)
  if (!cell) return true
  const [row, column] = cell
  for (const value of shuffled(Array.from({ length: size }, (_, index) => index + 1))) {
    if (!canPlace(board, row, column, value, size)) continue
    board[row][column] = value
    if (fillBoard(board, size)) return true
    board[row][column] = 0
  }
  return false
}

const countSolutions = (board: SudokuBoard, size: SudokuSize, limit = 2): number => {
  const cell = findEmptyCell(board, size)
  if (!cell) return 1
  const [row, column] = cell
  let count = 0
  for (let value = 1; value <= size && count < limit; value += 1) {
    if (!canPlace(board, row, column, value, size)) continue
    board[row][column] = value
    count += countSolutions(board, size, limit - count)
    board[row][column] = 0
  }
  return count
}

/** Validates a complete Sudoku solution for one of the supported board sizes. */
export const validateSudokuSolution = (board: SudokuBoard, size?: SudokuSize): boolean => {
  const boardSize = size ?? board.length
  if (!isSupportedSize(boardSize) || !isValidShape(board, boardSize)) return false
  const expected = new Set(Array.from({ length: boardSize }, (_, index) => index + 1))
  for (let row = 0; row < boardSize; row += 1) {
    if (new Set(board[row]).size !== boardSize || !board[row].every((value) => expected.has(value))) return false
    const column = board.map((currentRow) => currentRow[row])
    if (new Set(column).size !== boardSize || !column.every((value) => expected.has(value))) return false
  }
  const shape = BOX_SHAPES[boardSize]
  if (shape) {
    for (let row = 0; row < boardSize; row += shape.rows) {
      for (let column = 0; column < boardSize; column += shape.columns) {
        const values: number[] = []
        for (let boxRow = row; boxRow < row + shape.rows; boxRow += 1) {
          for (let boxColumn = column; boxColumn < column + shape.columns; boxColumn += 1) values.push(board[boxRow][boxColumn])
        }
        if (new Set(values).size !== boardSize || !values.every((value) => expected.has(value))) return false
      }
    }
  }
  return true
}

/** Generates a randomized complete solution and a child-friendly puzzle with unique clues where possible. */
export const generateSudokuPuzzle = (size: SudokuSize): SudokuPuzzle => {
  if (!isSupportedSize(size)) throw new Error('Sudoku size must be 5, 6, or 9')
  const empty = Array.from({ length: size }, () => Array<number>(size).fill(0))
  if (!fillBoard(empty, size)) throw new Error('Unable to generate Sudoku solution')
  const solution = copyBoard(empty)
  const puzzle = copyBoard(solution)
  const cells = shuffled(Array.from({ length: size * size }, (_, index) => index))
  const targetClues = CLUE_TARGETS[size]

  for (const cellIndex of cells) {
    const clues = puzzle.flat().filter((value) => value !== 0).length
    if (clues <= targetClues) break
    const row = Math.floor(cellIndex / size)
    const column = cellIndex % size
    const previous = puzzle[row][column]
    puzzle[row][column] = 0
    if (countSolutions(puzzle, size) !== 1) puzzle[row][column] = previous
  }

  return { size, puzzle, solution, clues: puzzle.flat().filter((value) => value !== 0).length }
}
