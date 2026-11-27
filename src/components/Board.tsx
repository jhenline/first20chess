import { useState } from 'react'
import { Chessboard } from 'react-chessboard'
import type { Color } from '../lib/types'

interface BoardProps {
  fen: string
  orientation: Color
  allowDragging: boolean
  onDrop: (from: string, to: string) => boolean
  squareStyles?: Record<string, React.CSSProperties>
}

const SELECTED_STYLE: React.CSSProperties = { backgroundColor: 'rgba(56, 189, 248, 0.45)' }

export function Board({ fen, orientation, allowDragging, onDrop, squareStyles }: BoardProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSquareClick = (square: string) => {
    if (!allowDragging) return
    if (selected === null) {
      setSelected(square)
      return
    }
    if (selected === square) {
      setSelected(null)
      return
    }
    const ok = onDrop(selected, square)
    setSelected(ok ? null : square)
  }

  const styles: Record<string, React.CSSProperties> = { ...squareStyles }
  if (selected) styles[selected] = { ...styles[selected], ...SELECTED_STYLE }

  return (
    <div className="w-full">
      <Chessboard
        options={{
          id: 'trainer-board',
          position: fen,
          boardOrientation: orientation,
          allowDragging,
          showAnimations: true,
          animationDurationInMs: 200,
          squareStyles: styles,
          darkSquareStyle: { backgroundColor: '#779556' },
          lightSquareStyle: { backgroundColor: '#ebecd0' },
          onSquareClick: ({ square }) => handleSquareClick(square),
          onPieceDrop: ({ sourceSquare, targetSquare }) => {
            setSelected(null)
            if (!targetSquare) return false
            return onDrop(sourceSquare, targetSquare)
          },
        }}
      />
    </div>
  )
}
