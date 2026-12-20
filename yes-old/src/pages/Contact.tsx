import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const contactLinks = [
  { label: 'Email', href: 'mailto:hello@esukunzu.com', icon: '✉' },
  { label: 'GitHub', href: 'https://github.com/esukunzu', icon: '⌘' },
  { label: 'Twitter', href: 'https://twitter.com/esukunzu', icon: '𝕏' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/esukunzu', icon: 'in' },
]

export default function Contact() {
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const leadRef = useRef<HTMLParagraphElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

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
      const leadLines = leadRef.current ? splitLines(leadRef.current) : []
      const eyebrowEl = eyebrowRef.current
      const links = linksRef.current?.querySelectorAll('.contact__links a') || []

      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 }, scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }})

      tl
        .from(eyebrowEl, { y: 20, opacity: 0, duration: 0.8 }, 0)
        .from(titleLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.1)
        .from(leadLines, { y: '100%', stagger: 0.1, duration: 1 }, 0.2)
        .from(links, { y: 20, opacity: 0, stagger: 0.15, duration: 0.8 }, 0.4)

      // Hover animations for links
      links.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          gsap.to(link, { x: 8, duration: 0.3, ease: 'power2.out' })
        })
        link.addEventListener('mouseleave', () => {
          gsap.to(link, { x: 0, duration: 0.3, ease: 'power2.out' })
        })
      })
    }, titleRef.current!)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <span ref={eyebrowRef} className="eyebrow">Contact</span>
      <h1 ref={titleRef} className="contact__title">
        Let's work together
      </h1>
      <p ref={leadRef} className="contact__lead">
        Have a project in mind? I'd love to hear about it. Send a note and I'll get back to you.
      </p>
      <div ref={linksRef} className="contact__links">
        {contactLinks.map((link, index) => (
          <a key={index} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
            <span aria-hidden="true">{link.icon}</span>
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}