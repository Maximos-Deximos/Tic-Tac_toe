import { useState } from 'react'
import Board from './Board'
import { createEmptyBoard } from '../game/logic'
import type { BoardState } from '../game/logic'

function Game() {
  const [history, setHistory] = useState<BoardState[]>(() => [
    createEmptyBoard(),
  ])
  const [currentMove, setCurrentMove] = useState(0)

  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  function handlePlay(index: number) {
    if (currentSquares[index] !== null) {
      return
    }

    const nextSquares = currentSquares.slice()
    nextSquares[index] = xIsNext ? 'X' : 'O'

    setHistory([...history.slice(0, currentMove + 1), nextSquares])
    setCurrentMove(currentMove + 1)
  }

  function handleRestart() {
    setHistory([createEmptyBoard()])
    setCurrentMove(0)
  }

  return (
    <main className="game">
      <h1>Jogo da Velha</h1>

      <p className="status" role="status" aria-live="polite">
        Próximo jogador: {xIsNext ? 'X' : 'O'}
      </p>

      <Board squares={currentSquares} onSquareClick={handlePlay} />

      <button type="button" className="restart" onClick={handleRestart}>
        Reiniciar jogo
      </button>
    </main>
  )
}

export default Game
