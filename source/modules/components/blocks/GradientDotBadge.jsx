// A rounded badge that starts with a gradient dot.

import { GradientDot } from "../common/GradientDot.jsx";
import { LandingRingBadge } from "../layout/LandingRingBadge.jsx";
export function GradientDotBadge({ children }) {
  return (
    <LandingRingBadge>
      <GradientDot />
      {children}
    </LandingRingBadge>
  );
}
