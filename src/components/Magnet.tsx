import { useRef, useState, useCallback } from 'react'
import type { ReactNode, ElementType, CSSProperties } from 'react'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  as?: ElementType
  className?: string
  style?: CSSProperties
}

export default function Magnet({
  children,
  padding = 100,
  strength = 4,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  as: Tag = 'div',
  className,
  style,
}: MagnetProps) {
  const ref = useRef<HTMLElement>(null)
  const [isActive, setIsActive] = useState(false)
  const [translate, setTranslate] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const inZone =
        e.clientX > rect.left - padding &&
        e.clientX < rect.right + padding &&
        e.clientY > rect.top - padding &&
        e.clientY < rect.bottom + padding

      if (inZone) {
        setIsActive(true)
        setTranslate({ x: (e.clientX - cx) / strength, y: (e.clientY - cy) / strength })
      } else {
        setIsActive(false)
        setTranslate({ x: 0, y: 0 })
      }
    },
    [padding, strength],
  )

  const handleMouseLeave = useCallback(() => {
    setIsActive(false)
    setTranslate({ x: 0, y: 0 })
  }, [])

  const handleEnter = useCallback(() => {
    window.addEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  const handleLeave = useCallback(() => {
    window.removeEventListener('mousemove', handleMouseMove)
    handleMouseLeave()
  }, [handleMouseMove, handleMouseLeave])

  const TagAny = Tag as any
  return (
    <TagAny
      ref={ref}
      className={className}
      style={{
        ...style,
        transform: `translate3d(${translate.x}px,${translate.y}px,0)`,
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: 'transform',
        display: 'inline-block',
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
    </TagAny>
  )
}
