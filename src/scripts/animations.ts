// Minimal motion for the whole site, powered by GSAP.
//
//  1. On load, the content of each page fades up one piece at a time.
//  2. Project cards and focus items fade up as they scroll into view.
//
// The hidden starting state lives in src/styles/global.css (see "Motion").
// To animate something new, add its selector there and in the lists below.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Tells the failsafe in BaseLayout that this script loaded.
(window as unknown as { __animReady: boolean }).__animReady = true;

const SCROLL_ITEMS = ".project, .focus-item";

// Page content that appears on load. Lists of scroll items are left out here
// because their items animate individually as they come into view.
const introTargets = Array.from(
  document.querySelectorAll<HTMLElement>(".page-content > *"),
).filter((el) => !el.matches(SCROLL_ITEMS) && !el.querySelector(SCROLL_ITEMS));

const scrollTargets = Array.from(document.querySelectorAll<HTMLElement>(SCROLL_ITEMS));

// Leaves the element fully visible and hands transforms back to CSS
// (focus items lift on hover, for example).
const settle = (els: gsap.TweenTarget) => {
  gsap.set(els, { opacity: 1, clearProps: "transform" });
};

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  settle([...introTargets, ...scrollTargets]);
} else {
  gsap.fromTo(
    introTargets,
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.05,
      onComplete: () => settle(introTargets),
    },
  );

  ScrollTrigger.batch(scrollTargets, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          overwrite: true,
          onComplete: () => settle(batch),
        },
      ),
  });
}
