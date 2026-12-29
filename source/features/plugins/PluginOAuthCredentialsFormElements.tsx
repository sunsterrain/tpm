import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function SharedCredentialsNote(props: TextProps) {
  return <Paragraph tone="heading" fill="mist" scale="sm" rounded="xl" padding="4" {...props} />;
}

export function FormatIconFrame(props: TextProps) {
  return (
    <Text
      layout="row"
      box="6"
      noShrink
      rounded="full"
      fill="white"
      justify="center"
      className="ring-1 ring-slate-200/70"
      {...props}
    />
  );
}

export function PluginOverviewText(props: ComponentProps<"div">) {
  return (
    <div
      className="prose prose-sm max-w-full bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg mb-6 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-200 [&_ul]:list-disc [&_ul]:ms-5 [&_ul]:mb-2 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:text-yellow-700 dark:[&_a]:text-yellow-400 [&_a:hover]:text-yellow-800 dark:[&_a:hover]:text-yellow-300"
      {...props}
    />
  );
}
