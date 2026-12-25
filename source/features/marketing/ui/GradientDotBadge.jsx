import { GradientDot } from "./GradientDot.jsx";
import { LandingRingBadge } from "./LandingRingBadge.jsx";

export function GradientDotBadge({ children }) {
  return (
    <LandingRingBadge>
      <GradientDot />
      {children}
    </LandingRingBadge>
  );
}
