import { useState } from 'react'
import Board from './Board'
import { calculateWinner, createEmptyBoard, isDraw } from '../game/logic'
import type { BoardState } from '../game/logic'

function Game() {
  const [history, setHistory] = useState<BoardState[]>(() => [
    createEmptyBoard(),
  ])
  const [currentMove, setCurrentMove] = useState(0)

  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]
  const winner = calculateWinner(currentSquares)
  const draw = winner === null && isDraw(currentSquares)
  const gameOver = winner !== null || draw
  const status = winner
    ? `Vencedor: ${winner}`
    : draw
      ? 'Empate!'
      : `Próximo jogador: ${xIsNext ? 'X' : 'O'}`

  function handlePlay(index: number) {
    if (gameOver || currentSquares[index] !== null) {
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
        {status}
      </p>

      <Board
        squares={currentSquares}
        onSquareClick={handlePlay}
        disabled={gameOver}
      />

      <button type="button" className="restart" onClick={handleRestart}>
        Reiniciar jogo
      </button>
    </main>
  )
}

export default Game
