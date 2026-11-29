import { describe, expect, it } from 'vitest'
import {
  calculateWinner,
  createEmptyBoard,
  isDraw,
  WINNING_LINES,
} from './logic'
import type { BoardState, Player } from './logic'

const winningCases: ReadonlyArray<{
  name: string
  line: readonly [number, number, number]
  player: Player
}> = [
  { name: 'primeira linha', line: [0, 1, 2], player: 'X' },
  { name: 'segunda linha', line: [3, 4, 5], player: 'X' },
  { name: 'terceira linha', line: [6, 7, 8], player: 'X' },
  { name: 'primeira coluna', line: [0, 3, 6], player: 'X' },
  { name: 'segunda coluna', line: [1, 4, 7], player: 'X' },
  { name: 'terceira coluna', line: [2, 5, 8], player: 'X' },
  { name: 'diagonal principal', line: [0, 4, 8], player: 'X' },
  { name: 'diagonal secundária', line: [2, 4, 6], player: 'X' },
]

const drawBoard: BoardState = [
  'X',
  'O',
  'X',
  'X',
  'O',
  'O',
  'O',
  'X',
  'X',
]

describe('createEmptyBoard', () => {
  it('cria um tabuleiro com nove posições vazias', () => {
    const board = createEmptyBoard()

    expect(board).toHaveLength(9)
    expect(board.every((square) => square === null)).toBe(true)
  })

  it('cria uma nova instância a cada chamada', () => {
    const firstBoard = createEmptyBoard()
    const secondBoard = createEmptyBoard()

    firstBoard[0] = 'X'

    expect(secondBoard[0]).toBeNull()
  })
})

describe('calculateWinner', () => {
  it('possui as oito combinações vencedoras', () => {
    expect(WINNING_LINES).toHaveLength(8)
  })

  it('retorna null para um tabuleiro vazio', () => {
    expect(calculateWinner(createEmptyBoard())).toBeNull()
  })

  it.each(winningCases)('detecta vitória na $name', ({ line, player }) => {
    const board = createEmptyBoard()

    for (const index of line) {
      board[index] = player
    }

    expect(calculateWinner(board)).toBe(player)
  })

  it('detecta vitória do jogador O', () => {
    const board = createEmptyBoard()
    board[0] = 'O'
    board[3] = 'O'
    board[6] = 'O'

    expect(calculateWinner(board)).toBe('O')
  })

  it('retorna null quando não há três marcas iguais em sequência', () => {
    const board = createEmptyBoard()
    board[0] = 'X'
    board[1] = 'X'
    board[2] = 'O'

    expect(calculateWinner(board)).toBeNull()
  })

  it('retorna null em um tabuleiro cheio sem vencedor', () => {
    expect(calculateWinner(drawBoard)).toBeNull()
  })
})

describe('isDraw', () => {
  it('retorna true para um tabuleiro cheio sem vencedor', () => {
    expect(isDraw(drawBoard)).toBe(true)
  })

  it('retorna false para um tabuleiro vazio', () => {
    expect(isDraw(createEmptyBoard())).toBe(false)
  })

  it('retorna false para um tabuleiro incompleto sem vencedor', () => {
    const board = createEmptyBoard()
    board[0] = 'X'
    board[4] = 'O'

    expect(isDraw(board)).toBe(false)
  })

  it('retorna false quando há um vencedor, mesmo com o tabuleiro cheio', () => {
    const board: BoardState = ['X', 'X', 'X', 'O', 'O', 'O', 'X', 'X', 'O']

    expect(isDraw(board)).toBe(false)
  })
})
