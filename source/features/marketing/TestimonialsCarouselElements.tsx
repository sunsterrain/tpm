import { Anchor } from "../../shared/ui/Anchor.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { TestimonialAvatar } from "./TestimonialAvatar.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function TestimonialControls(props: ComponentProps<typeof Row>) {
  return <Row tone="slateStrong" ms="auto" justify="end" gap="2" {...props} />;
}

export function TestimonialColumns(props: ComponentProps<"div">) {
  return (
    <div
      className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4"
      {...props}
    />
  );
}

export function TestimonialsItem(props: StackProps) {
  return (
    <Stack
      padding="6"
      rounded="3xl"
      textAlign="start"
      mb="4"
      mbSm="6"
      bordered
      line="slateLight"
      fill="white"
      shadow="sm"
      className="break-inside-avoid"
      {...props}
    />
  );
}

export function FeaturedAuthorRow(props: StackProps) {
  return (
    <CenteredRow
      position="relative"
      padding="0.5"
      rounded="full"
      bordered
      squareAspect
      {...props}
    />
  );
}

export function FeaturedAuthorAvatar(props: StackProps) {
  return <Stack box="12" layout="block" noShrink rounded="full" {...props} />;
}

export function FeaturedAuthorImage(
  props: WithDefaults<ComponentProps<typeof TestimonialAvatar>, "className">,
) {
  return <TestimonialAvatar className="block h-12 w-12 rounded-full bg-gray-50" {...props} />;
}

export function FeaturedAuthorInitial(props: StackProps) {
  return (
    <CenteredRow
      box="12"
      fill="black"
      rounded="full"
      extraClassName="text-white"
      weight="semibold"
      squareAspect
      {...props}
    />
  );
}

export function TestimonialsSourceLink(props: TextProps) {
  return (
    <Anchor
      layout="row"
      rounded="full"
      padding="0.5"
      position="absolute"
      fill="white"
      border
      w="fit"
      justify="center"
      squareAspect
      className="-end-1 -bottom-1 border-white"
      {...props}
    />
  );
}
