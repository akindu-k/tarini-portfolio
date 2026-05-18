import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

// Returns framer-motion MotionValues (0→1) so callers can feed them into
// useTransform / useSpring without triggering re-renders on every move.
export function useMousePosition() {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  useEffect(() => {
    const handle = (e) => {
      x.set(e.clientX / window.innerWidth)
      y.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [x, y])

  return { x, y }
}
