import { useEffect, useState, useRef } from 'react'

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#ef4444']
const PIECE_COUNT = 50

interface ConfettiPiece {
  id: number
  left: string
  color: string
  delay: string
  size: number
  shape: 'square' | 'circle'
}

export function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])
  const [fired, setFired] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired) {
          setFired(true)
          const newPieces: ConfettiPiece[] = Array.from({ length: PIECE_COUNT }, (_, i) => ({
            id: i,
            left: Math.random() * 100 + '%',
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            delay: Math.random() * 1 + 's',
            size: Math.random() * 8 + 6,
            shape: Math.random() > 0.5 ? 'square' : 'circle',
          }))
          setPieces(newPieces)

          setTimeout(() => setPieces([]), 4000)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [fired])

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            borderRadius: p.shape === 'circle' ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}
