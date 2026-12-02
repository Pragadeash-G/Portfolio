import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

export function initSmoothScroll(reducedMotion = false) {
  if (reducedMotion) {
    return null;
  }

  if (lenisInstance) {
    return lenisInstance;
  }

  lenisInstance = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.6,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  const tick = (time) => {
    lenisInstance?.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis: lenisInstance,
    destroy: () => {
      gsap.ticker.remove(tick);
      lenisInstance?.destroy();
      lenisInstance = null;
    },
  };
}

export function getLenis() {
  return lenisInstance;
}

export function registerSectionScrollReveals(rootEl, reducedMotion = false) {
  if (!rootEl || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    const headings = gsap.utils.toArray('[data-section-heading]');
    headings.forEach((heading) => {
      gsap.from(heading, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 84%',
          once: true,
        },
      });
    });

    const timelineItems = gsap.utils.toArray('[data-timeline-node]');
    timelineItems.forEach((node, idx) => {
      gsap.from(node, {
        x: idx % 2 === 0 ? -30 : 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 85%',
          once: true,
        },
      });
    });
  }, rootEl);

  return () => ctx.revert();
}
