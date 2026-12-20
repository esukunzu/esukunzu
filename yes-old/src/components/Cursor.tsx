import { useRef } from 'react'
import { useGSAP } from '@gsap/react'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const updatePosition = () => {
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15
      cursor.style.transform = `translate(${cursorX - 16}px, ${cursorY - 16}px)`
      requestAnimationFrame(updatePosition)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseEnter = () => {
      cursor.classList.add('hover')
    }

    const handleMouseLeave = () => {
      cursor.classList.remove('hover')
    }

    // Find all hoverable elements
    const hoverables = document.querySelectorAll('a, button, [role="button"], .focus__item')
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    document.addEventListener('mousemove', handleMouseMove)
    updatePosition()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return <div ref={cursorRef} className="cursor" aria-hidden="true" />
}