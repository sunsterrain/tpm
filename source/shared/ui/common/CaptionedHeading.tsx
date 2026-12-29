import type { ReactNode } from "react";

interface CaptionedHeadingProps {
  "data-element-id": string;
  title: ReactNode;
  caption: ReactNode;
}

export function CaptionedHeading({
  "data-element-id": elementId,
  title,
  caption,
}: CaptionedHeadingProps) {
  return (
    <div>
      <div data-element-id={elementId} className="font-medium">
        {title}
      </div>
      <div className="text-xs text-gray-500">{caption}</div>
    </div>
  );
}
