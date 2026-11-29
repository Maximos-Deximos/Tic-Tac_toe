import Square from './Square'
import type { BoardState } from '../game/logic'

type BoardProps = {
  squares: BoardState
  onSquareClick: (index: number) => void
  disabled?: boolean
}

function Board({ squares, onSquareClick, disabled = false }: BoardProps) {
  return (
    <div className="board" role="group" aria-label="Tabuleiro">
      {squares.map((value, index) => (
        <Square
          key={index}
          index={index}
          value={value}
          onClick={onSquareClick}
          disabled={disabled}
        />
      ))}
    </div>
  )
}

export default Board
