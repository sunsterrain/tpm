import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function TypingMindToolboxSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="4"
      padding="4"
      rounded="xl"
      className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-500/10 dark:to-white/[0.02]"
      {...props}
    />
  );
}

export function ToolboxIconTile(props: StackProps) {
  return (
    <Stack
      tone="link"
      box="12"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="xl"
      fill="white"
      shadow="sm"
      className="ring-1 ring-blue-100 dark:bg-blue-400/10 dark:ring-blue-400/20"
      {...props}
    />
  );
}

export function TypingMindToolboxHeading(props: ComponentProps<"h3">) {
  return <h3 className="m-0 text-lg font-semibold text-slate-900 dark:text-slate-100" {...props} />;
}

export function ToolboxTagline(props: TextProps) {
  return <Paragraph flushMargin mt="1" scale="sm" tone="soft" {...props} />;
}

export function ToolboxDescription(props: TextProps) {
  return <Paragraph flushMargin scale="sm" extraClassName="leading-6" tone="body" {...props} />;
}

export function ToolboxFeatureGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap="2.5" className="m-0 list-none p-0" {...props} />;
}

export function ToolboxFeatureItem(props: ComponentProps<"li">) {
  return (
    <li
      className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
      {...props}
    />
  );
}

export function ShieldIconRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      align="start"
      gap="3"
      borderTop
      line="slateLight"
      pt="4"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}

export function ToolboxShieldIcon(props: ComponentProps<typeof ShieldIcon>) {
  return (
    <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" {...props} />
  );
}

export function ToolboxNetworkNote(props: TextProps) {
  return <Paragraph flushMargin scale="xs" extraClassName="leading-6" tone="soft" {...props} />;
}
