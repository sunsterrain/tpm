import type { ComponentProps } from "react";

function RawContentText(props: ComponentProps<"pre">) {
  return (
    <pre
      className="bg-gray-100 dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 text-sm rounded mb-2 p-4 border overflow-auto"
      {...props}
    />
  );
}

interface RawContentPreviewProps {
  rawContent: string | undefined;
  style?: { height: string | undefined };
}

export function RawContentPreview({ rawContent, style }: RawContentPreviewProps) {
  return (
    <div className="pb-6">
      <RawContentText style={style}>{rawContent}</RawContentText>
    </div>
  );
}
