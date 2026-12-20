import { useRef } from 'react'
import { useGSAP } from '@gsap/react'

export default function Progress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const progress = progressRef.current
    if (!progress) return

    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = scrollTop / docHeight
      progress.style.transform = `scaleX(${scrollPercent})`
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => {
      window.removeEventListener('scroll', updateProgress)
    }
  }, [])

  return <div ref={progressRef} className="progress" aria-hidden="true" />
}