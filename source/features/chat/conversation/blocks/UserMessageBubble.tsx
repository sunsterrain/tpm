import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import type { ReactNode } from "react";

const fontSizes: Record<string, any> = {
  small: "text-sm",
  medium: "text-base leading-6",
  large: "text-lg",
  extra: "text-xl",
  "2extra": "text-2xl",
};

/** The coloured bubble around the user's own message. */
export function UserMessageBubble({
  fontSize,
  children,
}: {
  fontSize: string;
  children: ReactNode;
}) {
  return (
    <div
      data-element-id="user-message"
      dir="auto"
      className={`whitespace-pre-wrap break-words space-y-2 rounded-[13px] font-normal px-2.5 py-1.5 overflow-auto w-fit text-white max-w-full ${joinClassNames(
        "unicode-plaintext highlight-darkblue focus:outline bg-[color:var(--brand-color,#2563eb)]",
        fontSizes[fontSize] || "",
      )}`}
    >
      {children}
    </div>
  );
}
