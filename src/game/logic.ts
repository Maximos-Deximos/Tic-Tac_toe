export type Player = 'X' | 'O'
export type SquareValue = Player | null
export type BoardState = SquareValue[]

export const WINNING_LINES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function createEmptyBoard(): BoardState {
  return Array<SquareValue>(9).fill(null)
}

export function calculateWinner(squares: BoardState): Player | null {
  for (const [a, b, c] of WINNING_LINES) {
    const first = squares[a]

    if (first !== null && first === squares[b] && first === squares[c]) {
      return first
    }
  }

  return null
}

export function isDraw(squares: BoardState): boolean {
  return (
    calculateWinner(squares) === null &&
    squares.every((square) => square !== null)
  )
}
