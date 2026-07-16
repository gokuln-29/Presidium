import type { Transition, Variants } from "motion/react";

/**
 * Shared Framer Motion vocabulary for the whole site.
 * Every section should compose these primitives instead of
 * inventing bespoke easing/duration per component.
 */

export const luxuryEase: Transition["ease"] = [0.16, 1, 0.3, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: luxuryEase },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: luxuryEase },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: luxuryEase },
  },
};

export const slideInStart: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: luxuryEase },
  },
};

export const staggerChildren = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const hoverLift = {
  rest: { y: 0, transition: { duration: 0.35, ease: luxuryEase } },
  hover: { y: -6, transition: { duration: 0.35, ease: luxuryEase } },
};

export const imageZoom = {
  rest: { scale: 1, transition: { duration: 0.6, ease: luxuryEase } },
  hover: { scale: 1.06, transition: { duration: 0.6, ease: luxuryEase } },
};

/** Default viewport config so scroll-reveal only fires once, near the fold. */
export const revealViewport = { once: true, margin: "-80px" } as const;
