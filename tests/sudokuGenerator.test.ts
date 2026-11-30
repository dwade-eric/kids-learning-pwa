import { describe, expect, it } from 'vitest'
import { generateSudokuPuzzle, validateSudokuSolution, type SudokuSize } from '../src/features/sudoku/generator'

const sizes: SudokuSize[] = [5, 6, 9]

const countSolutions = (puzzle: number[][], size: SudokuSize): number => {
  const board = puzzle.map((row) => [...row])
  const canPlace = (row: number, column: number, value: number) => {
    for (let index = 0; index < size; index += 1) {
      if (board[row][index] === value || board[index][column] === value) return false
    }
    if (size === 5) return true
    const boxRows = size === 6 ? 2 : 3
    const boxColumns = size === 6 ? 3 : 3
    const startRow = Math.floor(row / boxRows) * boxRows
    const startColumn = Math.floor(column / boxColumns) * boxColumns
    for (let currentRow = startRow; currentRow < startRow + boxRows; currentRow += 1) {
      for (let currentColumn = startColumn; currentColumn < startColumn + boxColumns; currentColumn += 1) {
        if (board[currentRow][currentColumn] === value) return false
      }
    }
    return true
  }
  const solve = (): number => {
    let row = -1
    let column = -1
    for (let currentRow = 0; currentRow < size; currentRow += 1) {
      for (let currentColumn = 0; currentColumn < size; currentColumn += 1) {
        if (board[currentRow][currentColumn] === 0) { row = currentRow; column = currentColumn; break }
      }
      if (row !== -1) break
    }
    if (row === -1) return 1
    let total = 0
    for (let value = 1; value <= size && total < 2; value += 1) {
      if (!canPlace(row, column, value)) continue
      board[row][column] = value
      total += solve()
      board[row][column] = 0
    }
    return total
  }
  return solve()
}

describe('sudoku generator', () => {
  it.each(sizes)('generates a valid %ix%i solution and matching puzzle', (size) => {
    const result = generateSudokuPuzzle(size)
    expect(result.puzzle).toHaveLength(size)
    expect(result.puzzle.every((row) => row.length === size)).toBe(true)
    expect(validateSudokuSolution(result.solution, size)).toBe(true)
    for (const row of result.puzzle) for (const value of row) expect(value).toBeGreaterThanOrEqual(0), expect(value).toBeLessThanOrEqual(size)
    for (let row = 0; row < size; row += 1) for (let column = 0; column < size; column += 1) {
      if (result.puzzle[row][column] !== 0) expect(result.puzzle[row][column]).toBe(result.solution[row][column])
    }
    expect(countSolutions(result.puzzle, size)).toBe(1)
  })

  it('makes consecutive puzzles random', () => {
    const puzzles = Array.from({ length: 4 }, () => JSON.stringify(generateSudokuPuzzle(6).puzzle))
    expect(new Set(puzzles).size).toBeGreaterThan(1)
  })
})
