import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function LogoHeadingColumn(props: StackProps) {
  return (
    <Stack
      className="flex-col"
      justify="start"
      align="center"
      gapY="3"
      layout="inline"
      {...props}
    />
  );
}

export function LogoHeadingRow(props: StackProps) {
  return (
    <Stack
      className="h-16"
      justify="start"
      align="center"
      gapX="2"
      gapXMd="4"
      layout="inline"
      {...props}
    />
  );
}

export function LogoHeadingImage(props: ComponentProps<"img">) {
  return (
    <img
      className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

export function WordmarkTyping(props: TextProps) {
  return <Text tone="strong" weight="bold" className="font-inter leading-10" {...props} />;
}

export function WordmarkMind(props: TextProps) {
  return <Text tone="link" weight="bold" className="font-inter leading-10" {...props} />;
}
