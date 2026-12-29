import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ReviewWidgetPanel({
  concealed,
  ...props
}: Omit<StackProps, "concealed"> & { concealed: boolean }) {
  return (
    <Box
      toast="slideUp"
      edges="bottomEnd"
      position="fixed"
      padding="4"
      paddingSm="0"
      layer="100"
      maxWidth="full"
      duration="300"
      className={joinClassNames(
        "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
        concealed && "!duration-0 opacity-0 pointer-events-none",
      )}
      {...props}
    />
  );
}

export function ShareYourExperienceCard(props: StackProps) {
  return (
    <Box
      position="relative"
      padding="4"
      rounded="xl"
      tone="white"
      shadow="xl"
      className="bg-[#4380FF]"
      {...props}
    />
  );
}

export function ShareYourExperienceHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="lg" fullWidth layout="center" {...props} />;
}

export function ReviewWidgetCloseButton(props: ButtonProps) {
  return (
    <Button
      rounded="full"
      padding="icon"
      tone="white"
      hoverFill="whitePlain"
      hoverTone="blackPlain"
      {...props}
    />
  );
}

export function ReviewDivider(props: StackProps) {
  return <Box my="4" borderTop line="medium" opacity="half" className="w-1/4" {...props} />;
}

export function ReviewWidgetSnoozeButton(props: ComponentProps<typeof IconButton>) {
  return <IconButton tone="whiteSoft" hoverTone="white" layout="row" gap="1" {...props} />;
}

export function HowsTypingMindWorkingForYouHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} mt="1" scale="lg" weight="medium" {...props} />;
}

export function GoodRow(props: ComponentProps<typeof Row>) {
  return <Row justify="center" gap="4" mt="4" align="none" {...props} />;
}

export function ReviewWidgetIdeasLink(props: TextProps) {
  return (
    <Anchor
      layout="row"
      tone="white"
      scale="sm"
      weight="medium"
      gap="2"
      truncate
      rounded="md"
      mt="4"
      px="3"
      py="2"
      fullWidth
      transition="colors"
      justify="center"
      className="sm:justify-normal sm:w-fit bg-black/80 hover:bg-black focus-visible:outline-offset-4 focus-visible:outline-blue-600 disabled:bg-gray-400"
      {...props}
    />
  );
}
