"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type Variants,
} from "motion/react";

const subscribeNoop = () => () => {};
const getTrue = () => true;
const getFalse = () => false;

/**
 * Hydration-safe "has mounted" flag. useReducedMotion() is false during SSR
 * and true on the client for reduced users, so branching rendered output on
 * it directly causes hydration mismatches — gate such branches on this.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(subscribeNoop, getTrue, getFalse);
}

/**
 * Shared motion vocabulary for the whole site.
 * One easing family, a few distinct entrance shapes, and scroll-linked
 * parallax — so sections feel choreographed instead of identical.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

const variants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94, y: 24 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  },
  clip: {
    hidden: { clipPath: "inset(12% 6% 12% 6% round 24px)", opacity: 0.6 },
    visible: {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      opacity: 1,
      transition: { duration: 1.1, ease: EASE },
    },
  },
  left: {
    hidden: { opacity: 0, x: -48 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
  },
  right: {
    hidden: { opacity: 0, x: 48 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
  },
};

export type RevealVariant = keyof typeof variants;

export function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  amount = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants[variant]}
      transition={{ delay }}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its <StaggerItem> children as they enter the viewport. */
export function Stagger({
  children,
  className = "",
  gap = 0.09,
  amount = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ staggerChildren: gap }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
}) {
  return (
    <motion.div className={className} variants={variants[variant]}>
      {children}
    </motion.div>
  );
}

/**
 * Apple-style masked line reveal for headlines. Splits on <br/> boundaries is
 * not possible in CSS alone, so pass `lines` as an array of nodes; each line
 * slides up from behind an overflow mask with a slight stagger.
 */
export function MaskLines({
  lines,
  as: Tag = "h2",
  className = "",
}: {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  // The inner span starts fully clipped by the overflow mask, so it can never
  // intersect the viewport itself — observe the visible wrapper instead and
  // let variants propagate down.
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <motion.span
          key={index}
          // padding/negative-margin pair gives descenders (j, g, å-rings)
          // headroom inside the overflow mask without adding line gap
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.15em", marginBottom: "-0.15em" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.span
            style={{ display: "block", willChange: "transform" }}
            variants={{
              hidden: { y: "110%" },
              visible: { y: "0%", transition: { duration: 0.9, ease: EASE, delay: 0.09 * index } },
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}

/** Scroll-linked parallax wrapper. speed > 0 drifts up slower than scroll. */
export function Parallax({
  children,
  className = "",
  speed = 60,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  style?: MotionStyle;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y: mounted && reduced ? 0 : y }}>
      {children}
    </motion.div>
  );
}
