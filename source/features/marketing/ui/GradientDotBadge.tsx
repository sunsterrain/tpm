import { GradientDot } from "./GradientDot.tsx";
import { LandingRingBadge } from "./LandingRingBadge.tsx";
import type { ReactNode } from "react";

export function GradientDotBadge({ children }: { children: ReactNode }) {
  return (
    <LandingRingBadge>
      <GradientDot />
      {children}
    </LandingRingBadge>
  );
}
