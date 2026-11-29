import type { SquareValue } from '../game/logic'

type SquareProps = {
  index: number
  value: SquareValue
  onClick: (index: number) => void
  disabled?: boolean
}

function Square({ index, value, onClick, disabled = false }: SquareProps) {
  return (
    <button
      type="button"
      className="square"
      aria-label={`Posição ${index + 1}: ${value ?? 'vazia'}`}
      disabled={disabled || value !== null}
      onClick={() => onClick(index)}
    >
      {value}
    </button>
  )
}

export default Square
