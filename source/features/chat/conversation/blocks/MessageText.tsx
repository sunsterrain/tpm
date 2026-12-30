import type { ComponentProps } from "react";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.tsx";
import { wrapJsonInCodeFence } from "../MessageContent.tsx";
import { REHYPE_PLUGINS, REMARK_PLUGINS } from "../MessageRendering.ts";

export interface MessageTextFormat {
  components: ComponentProps<typeof MathRenderer>["components"];
  /** What has been typed out so far while the reply is animated, or null when it is not. */
  typedText: string | null;
}

/** Text of a message, shown as Markdown. */
export function MessageText({ text, components, typedText }: MessageTextFormat & { text: string }) {
  return (
    <MathRenderer
      remarkPlugins={REMARK_PLUGINS}
      rehypePlugins={REHYPE_PLUGINS}
      components={components}
    >
      {typedText !== null ? typedText : wrapJsonInCodeFence(text)}
    </MathRenderer>
  );
}
