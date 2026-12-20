import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Grain() {
  useGSAP(() => {
    const grain = document.querySelector('.grain')
    if (!grain) return

    // Subtle animation for grain texture
    gsap.to(grain, {
      opacity: 0.05,
      duration: 8,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    })
  }, [])

  return <div className="grain" aria-hidden="true" />
}