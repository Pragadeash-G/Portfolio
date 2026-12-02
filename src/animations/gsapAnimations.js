import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function animateHeroEntrance(container, reducedMotion = false) {
  if (!container) return () => {};

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set('[data-hero-reveal], [data-hero-char]', { opacity: 1, y: 0, clearProps: 'transform' });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.from('[data-hero-badge]', {
      y: 22,
      opacity: 0,
      duration: 0.7,
    })
      .from(
        '[data-hero-char]',
        {
          y: 48,
          opacity: 0,
          rotateX: -65,
          transformOrigin: '50% 100%',
          stagger: 0.028,
          duration: 0.75,
        },
        '-=0.35'
      )
      .from(
        '[data-hero-reveal]',
        {
          y: 26,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
        },
        '-=0.45'
      );
  }, container);

  return () => ctx.revert();
}

export function animateStaggerCards(container, selector = '[data-stagger-card]', reducedMotion = false) {
  if (!container || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray(selector);
    if (!items.length) return;

    gsap.from(items, {
      y: 36,
      opacity: 0,
      scale: 0.96,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 78%',
        once: true,
      },
    });
  }, container);

  return () => ctx.revert();
}
