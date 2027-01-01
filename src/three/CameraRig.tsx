import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { sceneState } from './sceneState'

gsap.registerPlugin(ScrollTrigger)

const CAMERA_STOPS = [
  { id: 'hero', position: [0.2, 0.1, 8.2] as const },
  { id: 'about', position: [-1.4, 0.6, 10] as const },
  { id: 'building', position: [1.6, -0.4, 10.5] as const },
  { id: 'skills', position: [-1.1, 0.9, 9.6] as const },
  { id: 'projects', position: [0.4, 0.15, 7.6] as const },
  { id: 'dsa', position: [1.2, -0.5, 10] as const },
  { id: 'mindset', position: [-1.3, 0.4, 10.4] as const },
  { id: 'contact', position: [0.2, 0.2, 11.5] as const },
]

const LOOK = new Vector3(1.6, 0, 0)

export default function CameraRig() {
  const { camera } = useThree()
  const current = useRef(new Vector3(0.2, 0.1, 8.2))
  const target = useRef(new Vector3(0.2, 0.1, 8.2))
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

  useFrame((state, delta) => {
    sceneState.pointerX = state.pointer.x
    sceneState.pointerY = state.pointer.y

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    sceneState.progress = window.scrollY / max

    const points = stops.current
    if (points.length >= 2) {
      const scrollY = window.scrollY
      let nextIndex = points.findIndex((stop) => stop.y > scrollY)
      if (nextIndex < 0) nextIndex = points.length - 1
      const left = points[Math.max(0, nextIndex - 1)]
      const right = points[nextIndex]
      const span = Math.max(1, right.y - left.y)
      const amount = Math.min(1, Math.max(0, (scrollY - left.y) / span))
      const eased = amount * amount * (3 - 2 * amount)

      target.current.set(
        left.position[0] + (right.position[0] - left.position[0]) * eased,
        left.position[1] + (right.position[1] - left.position[1]) * eased,
        left.position[2] + (right.position[2] - left.position[2]) * eased,
      )
    }

    current.current.lerp(target.current, 1 - Math.exp(-1.8 * delta))
    camera.position.set(
      current.current.x + state.pointer.x * 0.35,
      current.current.y + state.pointer.y * 0.22,
      current.current.z,
    )
    camera.lookAt(LOOK.x + state.pointer.x * 0.25, LOOK.y + state.pointer.y * 0.15, 0)
  })

  return null
}
