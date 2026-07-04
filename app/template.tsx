"use client";

import { MotionConfig } from "motion/react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="route-surface">{children}</div>
    </MotionConfig>
  );
}
