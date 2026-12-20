// Shared behaviour for the About, Portfolio and Contact pages:
// custom cursor, page-to-page wipe, intro animation, scroll progress bar and
// scroll-reveal. Mark any element with class="reveal" to fade it in on scroll,
// and wrap title lines in .line-mask > span to slide them up.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power2.out" });

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Same-site links that go to a different page get the wipe transition. */
function isPageLink(link: HTMLAnchorElement): boolean {
  if (link.target === "_blank" || link.hasAttribute("download")) return false;
  const target = new URL(link.href, window.location.href);
  return target.origin === window.location.origin && target.pathname !== window.location.pathname;
}

function initCursor(): void {
  const cursor = document.querySelector<HTMLElement>(".cursor");
  if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

  const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const pointer = { ...position };

  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  // Ease the dot toward the real pointer so it trails slightly.
  gsap.ticker.add(() => {
    position.x += (pointer.x - position.x) * 0.18;
    position.y += (pointer.y - position.y) * 0.18;
    cursor.style.left = `${position.x}px`;
    cursor.style.top = `${position.y}px`;
  });
}

function initPageTransition(): void {
  const wipe = document.querySelector<HTMLElement>(".transition");
  if (!wipe || reducedMotion) return;

  const park = () => {
    gsap.set(wipe, { y: 0, yPercent: -100 });
    wipe.style.pointerEvents = "";
  };
  park();

  // Coming back with the browser's back button can restore the page exactly as
  // it was left, i.e. with the wipe still covering the screen.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) park();
  });

  document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
    if (!isPageLink(link)) return;

    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      event.preventDefault();
      wipe.style.pointerEvents = "all";
      gsap.to(wipe, {
        yPercent: 0,
        duration: 0.7,
        ease: "power3.inOut",
        onComplete: () => {
          window.location.href = link.href;
        },
      });
    });
  });
}

function initIntro(): void {
  if (reducedMotion) return;

  if (document.querySelector(".page")) {
    gsap.from(".page > *", { y: 18, opacity: 0, duration: 0.45, stagger: 0.04, delay: 0.08 });
  }
  gsap.from(".nav", { y: -26, opacity: 0, duration: 0.65, delay: 0.05, ease: "power3.out" });
}

function initScrollEffects(): void {
  const progress = document.querySelector<HTMLElement>(".progress");
  if (progress) {
    gsap.to(progress, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  }

  if (!reducedMotion) {
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
      gsap.from(element, {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%" },
      });
    });

    gsap.utils.toArray<HTMLElement>(".line-mask span").forEach((line) => {
      gsap.from(line, {
        yPercent: 110,
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: line.parentElement, start: "top 90%" },
      });
    });
  }

  ScrollTrigger.refresh();
}

initCursor();
initPageTransition();
initIntro();
initScrollEffects();

// Web fonts change text height, so re-measure scroll positions once they load.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
