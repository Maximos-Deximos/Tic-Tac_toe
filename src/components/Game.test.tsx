import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Game from './Game'

function getSquare(position: number) {
  return screen.getByRole('button', {
    name: new RegExp(`^Posição ${position}:`),
  })
}

describe('Game', () => {
  it('T01 — exibe o tabuleiro e as informações iniciais', () => {
    render(<Game />)

    expect(
      screen.getByRole('heading', { name: 'Jogo da Velha' }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('button', { name: /^Posição \d+:/ }),
    ).toHaveLength(9)
    expect(screen.getByRole('status')).toHaveTextContent('Próximo jogador: X')
    expect(
      screen.getByRole('button', { name: 'Reiniciar jogo' }),
    ).toBeInTheDocument()
  })

  it('T02 — marca a posição selecionada com a marca do jogador', async () => {
    const user = userEvent.setup()
    render(<Game />)

    await user.click(getSquare(1))

    expect(getSquare(1)).toHaveTextContent('X')
    expect(getSquare(1)).toHaveAccessibleName('Posição 1: X')
  })

  it('T03 — alterna corretamente entre X e O', async () => {
    const user = userEvent.setup()
    render(<Game />)

    await user.click(getSquare(1))

    expect(screen.getByRole('status')).toHaveTextContent('Próximo jogador: O')

    await user.click(getSquare(2))

    expect(getSquare(2)).toHaveTextContent('O')
    expect(screen.getByRole('status')).toHaveTextContent('Próximo jogador: X')
  })

  it('T04 — não sobrescreve uma posição ocupada', async () => {
    const user = userEvent.setup()
    render(<Game />)

    await user.click(getSquare(1))
    await user.click(getSquare(1))

    expect(getSquare(1)).toHaveTextContent('X')
    expect(getSquare(1)).not.toHaveTextContent('O')
    expect(screen.getByRole('status')).toHaveTextContent('Próximo jogador: O')
  })

  it('T07 — reinicia o tabuleiro e volta para o jogador X', async () => {
    const user = userEvent.setup()
    render(<Game />)

    await user.click(getSquare(1))
    await user.click(getSquare(2))
    await user.click(screen.getByRole('button', { name: 'Reiniciar jogo' }))

    expect(
      screen.getAllByRole('button', { name: /: vazia$/ }),
    ).toHaveLength(9)
    expect(screen.getByRole('status')).toHaveTextContent('Próximo jogador: X')
  })
})
