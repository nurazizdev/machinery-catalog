import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade + rise scroll reveal, applied via data attributes so any Astro component
 * can opt in without writing GSAP code:
 *   - data-reveal            single element
 *   - data-reveal-group      animates direct children with an 80ms stagger
 * Elements are visible by default in markup/CSS; GSAP only sets the "from" state
 * when it actually runs, so nothing breaks if JS fails to load or the user has
 * prefers-reduced-motion enabled (in which case we skip animating entirely).
 *
 * Anything already inside (or close to) the viewport at load time is left
 * alone rather than animated — for above-the-fold content, ScrollTrigger's
 * "has this already scrolled past its trigger point" check races against
 * Lenis's smooth-scroll events and late image/font layout shifts, and can
 * leave the element permanently mid-fade (visible bug: first-in-a-row item
 * settles, later ones stay a few px low/faded forever). Below-the-fold
 * content — the actual point of a *scroll* reveal — is unaffected and still
 * animates in normally once the user scrolls to it.
 */
export function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const revealThreshold = window.innerHeight * 0.85;
  const isAlreadyInView = (el: HTMLElement) => el.getBoundingClientRect().top < revealThreshold;

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (isAlreadyInView(el)) return;
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const children = (Array.from(group.children) as HTMLElement[]).filter((c) => !isAlreadyInView(c));
    if (!children.length) return;
    gsap.from(children, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: group,
        start: "top 85%",
        once: true,
      },
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollReveal);
} else {
  initScrollReveal();
}
