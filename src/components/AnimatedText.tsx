import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import type { CSSProperties } from 'react'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: CSSProperties
}

function AnimatedWord({
  word,
  progress,
  start,
  end,
}: {
  word: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.28, 1])

  return (
    <motion.span
      style={{ opacity, display: 'inline-block', marginRight: '0.28em' }}
    >
      {word}
    </motion.span>
  )
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.35'],
  })
  const words = text.split(' ')
  const total = words.length

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => (
        <AnimatedWord
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          start={i / total}
          end={Math.min(1, (i + 1.4) / total)}
        />
      ))}
    </p>
  )
}
