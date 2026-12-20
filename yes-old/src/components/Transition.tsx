import { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Transition() {
  const location = useLocation()
  const transitionRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const transition = transitionRef.current
    if (!transition) return

    // Initial state - already covering the screen
    gsap.set(transition, { scaleY: 1, transformOrigin: 'bottom' })

    // Animate out on mount
    gsap.to(transition, {
      scaleY: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      transformOrigin: 'top',
    })
  }, [])

  // Handle page transitions
  useGSAP(() => {
    const transition = transitionRef.current
    if (!transition) return

    const ctx = gsap.context(() => {
      gsap.to(transition, {
        scaleY: 1,
        duration: 0.4,
        ease: 'power2.inOut',
        transformOrigin: 'top',
        onComplete: () => {
          // Page has changed, now animate out
          gsap.to(transition, {
            scaleY: 0,
            duration: 0.4,
            ease: 'power2.inOut',
            transformOrigin: 'bottom',
            delay: 0.1,
          })
        },
      })
    }, transition)

    return () => ctx.revert()
  }, [location.pathname])

  return <div ref={transitionRef} className="transition" aria-hidden="true" />
}