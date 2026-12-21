import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Fade and slide up anything with class="reveal" as it scrolls into view
gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
  gsap.from(el, {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 85%" },
  });
});

// Scrubbed: animation follows the scrollbar
gsap.to(".hero-title", {
  yPercent: -30,
  ease: "none",
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
});

// Pinned section: stays fixed while you scroll through it
ScrollTrigger.create({ trigger: ".pin-me", start: "top top", end: "+=800", pin: true });
