import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CAMERA_STOPS = [
  { id: 'hero', position: [0, 0, 12] as const },
  { id: 'about', position: [-3, 1, 13] as const },
  { id: 'building', position: [3, -1, 14] as const },
  { id: 'skills', position: [-2, 2, 13] as const },
  { id: 'projects', position: [0, 0, 11] as const },
  { id: 'dsa', position: [2, -1, 13] as const },
  { id: 'mindset', position: [-2, 1, 14] as const },
  { id: 'contact', position: [0, 0, 16] as const },
]

export default function CameraRig() {
  const { camera } = useThree()
  const current = useRef(new Vector3(0, 0, 12))
  const target = useRef(new Vector3(0, 0, 12))
  const stops = useRef<Array<{ y: number; position: readonly [number, number, number] }>>([])

  useEffect(() => {
    const measureSections = () => {
      stops.current = CAMERA_STOPS.flatMap(({ id, position }) => {
        const element = document.getElementById(id)
        return element ? [{ y: element.getBoundingClientRect().top + window.scrollY, position }] : []
      })
    }
    measureSections()
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onRefresh: measureSections,
    })
    window.addEventListener('resize', measureSections)

    return () => {
      trigger.kill()
      window.removeEventListener('resize', measureSections)
    }
  }, [])

  useFrame((_, delta) => {
    const scrollY = window.scrollY
    const points = stops.current
    if (points.length < 2) return
    let nextIndex = points.findIndex((stop) => stop.y > scrollY)
    if (nextIndex < 0) nextIndex = points.length - 1
    const left = points[Math.max(0, nextIndex - 1)]
    const right = points[nextIndex]
    const span = Math.max(1, right.y - left.y)
    const amount = Math.min(1, Math.max(0, (scrollY - left.y) / span))

    target.current.set(
      left.position[0] + (right.position[0] - left.position[0]) * amount,
      left.position[1] + (right.position[1] - left.position[1]) * amount,
      left.position[2] + (right.position[2] - left.position[2]) * amount,
    )
    current.current.lerp(target.current, 1 - Math.exp(-1.5 * delta))
    camera.position.copy(current.current)
    camera.lookAt(0, 0, 0)
  })

  return null
}