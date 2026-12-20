import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const focusItems = [
  {
    label: 'Design Systems',
    title: 'Scalable, consistent interfaces',
    description: 'Building component libraries and design tokens that grow with your product — not against it.',
  },
  {
    label: 'Frontend Architecture',
    title: 'Performant, maintainable code',
    description: 'TypeScript, React, and modern tooling configured for developer experience and runtime speed.',
  },
  {
    label: 'Motion Design',
    title: 'Meaningful, performant animation',
    description: 'GSAP-powered interactions that guide users without distracting — 60fps on every device.',
  },
  {
    label: 'Accessibility',
    title: 'Inclusive by default',
    description: 'WCAG AA compliance baked in from day one — semantic HTML, focus management, reduced motion.',
  },
]

export default function Focus() {
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const splitLines = (element: HTMLElement) => {
        const text = element.textContent || ''
        element.innerHTML = text
          .split('\n')
          .map(line => `<span class="line-mask"><span>${line}</span></span>`)
          .join('')
        return element.querySelectorAll('.line-mask span')
      }

      const titleLines = titleRef.current ? splitLines(titleRef.current) : []
      const eyebrowEl = eyebrowRef.current
      const items = itemsRef.current?.querySelectorAll('.focus__item') || []

      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 }, scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }})

      tl
        .from(eyebrowEl, { y: 20, opacity: 0, duration: 0.8 }, 0)
        .from(titleLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.1)
        .from(items, { y: 40, opacity: 0, stagger: 0.15, duration: 0.8 }, 0.3)

      // Hover animations for focus items
      items.forEach((item) => {
        const h2 = item.querySelector('h2')
        const p = item.querySelector('p')
        if (h2 || p) {
          item.addEventListener('mouseenter', () => {
            gsap.to([h2, p], { x: 8, duration: 0.3, ease: 'power2.out' })
          })
          item.addEventListener('mouseleave', () => {
            gsap.to([h2, p], { x: 0, duration: 0.3, ease: 'power2.out' })
          })
        }
      })
    }, titleRef.current!)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <span ref={eyebrowRef} className="eyebrow">Focus</span>
      <h1 ref={titleRef} className="section-title">
        What I focus on
      </h1>
      <div ref={itemsRef} className="focus__grid">
        {focusItems.map((item, index) => (
          <article key={index} className="focus__item">
            <span>{item.label}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </>
  )
}