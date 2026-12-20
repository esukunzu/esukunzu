import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function About() {
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const nowLabelsRef = useRef<HTMLDivElement>(null)
  const nowValuesRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLDivElement>(null)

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
      const textLines = textRef.current ? splitLines(textRef.current) : []
      const moreLines = moreRef.current ? splitLines(moreRef.current) : []
      const eyebrowEl = eyebrowRef.current
      const nowLabels = nowLabelsRef.current?.querySelectorAll('.now__label') || []
      const nowValues = nowValuesRef.current?.querySelectorAll('.now__value') || []

      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 }, scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }})

      tl
        .from(eyebrowEl, { y: 20, opacity: 0, duration: 0.8 }, 0)
        .from(titleLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.1)
        .from(textLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.2)
        .from(nowLabels, { y: 20, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.3)
        .from(nowValues, { y: 20, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.4)
        .from(moreLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.6)
    }, titleRef.current!)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <span ref={eyebrowRef} className="eyebrow">About</span>
      <h1 ref={titleRef} className="section-title">
        Quiet, functional, considered.
      </h1>
      <p ref={textRef} className="about__text">
        I build things that feel inevitable — not because they're flashy, but because every decision has a reason.
      </p>
      <div className="now__row">
        <div ref={nowLabelsRef}>
          <span className="now__label">Currently</span>
          <span className="now__label">Listening</span>
          <span className="now__label">Reading</span>
        </div>
        <div ref={nowValuesRef}>
          <span className="now__value">Building design systems</span>
          <span className="now__value">Ambient electronic</span>
          <span className="now__value">The Design of Everyday Things</span>
        </div>
      </div>
      <div ref={moreRef} className="about__more">
        <p>
          Ten years of writing code, shipping products, and learning that the best solution is usually the simplest one that works.
        </p>
        <p>
          Based in Tokyo. Available for select collaborations.
        </p>
      </div>
    </>
  )
}