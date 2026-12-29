import type { ComponentProps } from "react";

export function MessageVideo(props: ComponentProps<"video">) {
  return (
    <video
      className="block max-h-[70vh] w-full max-w-[500px] rounded-lg border border-gray-200 bg-black dark:border-gray-600"
      {...props}
    />
  );
}
