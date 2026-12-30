import type { ReactNode } from "react";
import { HelpText } from "../../../shared/ui/HelpText.tsx";

export function FeatureBlurb({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mt-3 font-semibold @[380px]:mt-0 @[600px]:mt-3">{title}</p>
      <HelpText className="mt-1">{children}</HelpText>
    </div>
  );
}
