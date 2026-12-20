import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'

export default function Home() {
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroLeadRef = useRef<HTMLParagraphElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Split text into lines for animation
      const splitLines = (element: HTMLElement) => {
        const text = element.textContent || ''
        element.innerHTML = text
          .split('\n')
          .map(line => `<span class="line-mask"><span>${line}</span></span>`)
          .join('')
        return element.querySelectorAll('.line-mask span')
      }

      const titleLines = heroTitleRef.current ? splitLines(heroTitleRef.current) : []
      const leadLines = heroLeadRef.current ? splitLines(heroLeadRef.current) : []
      const eyebrowEl = eyebrowRef.current
      const ctaEl = ctaRef.current

      // Master timeline
      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 } })

      tl
        .from(eyebrowEl, { y: 20, opacity: 0, duration: 0.8 }, 0)
        .from(titleLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.1)
        .from(leadLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.3)
        .from(ctaEl, { y: 20, opacity: 0, duration: 0.8 }, 0.5)
    }, heroTitleRef.current!)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <span ref={eyebrowRef} className="eyebrow">Personal Site</span>
      <h1 ref={heroTitleRef} className="hero__title">
        esukunzu
      </h1>
      <p ref={heroLeadRef} className="hero__lead">
        Quiet, functional, and considered things for the web.
      </p>
      <Link ref={ctaRef} to="/about" className="reveal">
        Explore →
      </Link>
    </>
  )
}