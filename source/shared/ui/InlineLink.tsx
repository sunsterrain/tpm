import type { ComponentProps } from "react";

// An underlined blue link inside a sentence.
// Every other prop goes to Text, so spacing and size are props here too.
export function InlineLink(props: ComponentProps<"a">) {
  return <a className="text-blue-600 font-medium dark:text-blue-400 underline" {...props} />;
}
