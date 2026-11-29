import { Variants } from "framer-motion";

export const balloonContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.06, staggerDirection: -1 },
  },
};

export const balloonVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22, mass: 0.9 },
  },
  exit: {
    opacity: 0,
    y: -14,
    scale: 0.96,
    transition: { duration: 0.28, ease: [0.4, 0, 1, 1] },
  },
};

export const bubbleContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

export const bubbleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
  exit: {
    opacity: 0,
    scale: 0.75,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

export const cardsAreaVariants: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: "blur(4px)",
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
};

export const mascotVariants: Variants = {
  hidden: (dir: 1 | -1) => ({
    opacity: 0,
    y: 40,
    x: dir * 30,
    scale: 0.88,
    filter: "blur(8px)",
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] },
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    y: 24,
    x: dir * -20,
    scale: 0.92,
    filter: "blur(6px)",
    transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
  }),
};

export const copyVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.26, ease: "easeIn" },
  },
};

export const floatTransition = (delay: number) => ({
  y: {
    repeat: Infinity,
    repeatType: "mirror" as const,
    duration: 3.2 + delay * 0.4,
    ease: "easeInOut",
    delay,
  },
});

export const bubblePulseTransition = (delay: number, duration: number) => ({
  y: {
    repeat: Infinity,
    repeatType: "mirror" as const,
    duration,
    ease: "easeInOut",
    delay,
  },
  scale: {
    repeat: Infinity,
    repeatType: "mirror" as const,
    duration: duration * 1.1,
    ease: "easeInOut",
    delay,
  },
});