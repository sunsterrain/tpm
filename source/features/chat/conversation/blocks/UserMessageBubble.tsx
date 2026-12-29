import { Box } from "../../../../shared/ui/Box.tsx";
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
export function UserMessageBubble({ fontSize, children }: { fontSize: any; children: ReactNode }) {
  return (
    <Box
      data-element-id="user-message"
      dir="auto"
      wrapText="keepAndWrap"
      space="2"
      rounded="13px"
      weight="normal"
      px="2.5"
      py="1.5"
      overflow="auto"
      fitWidth
      tone="white"
      maxWidth="full"
      className={joinClassNames(
        "unicode-plaintext highlight-darkblue focus:outline bg-[color:var(--brand-color,#2563eb)]",
        fontSizes[fontSize] || "",
      )}
    >
      {children}
    </Box>
  );
}
