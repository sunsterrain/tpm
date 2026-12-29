import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { ContainerBox } from "../../../shared/ui/ContainerBox.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ChatSpaceBackgroundCard(props: ComponentProps<typeof ContainerBox>) {
  return (
    <ContainerBox
      className="resize-container"
      position="relative"
      extraClassName="dark:bg-[--main-dark-color]"
      layout="row"
      fullHeight
      minHeightZero
      grow
      {...props}
    />
  );
}

export function PinnedMessagesHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="lg" weight="semibold" layout="center" {...props} />;
}

export function InputQueueDock(props: StackProps) {
  return (
    <Box
      position="fixed"
      px="10"
      layer="50"
      maxWidth="full"
      className="bottom-40 sm:end-20 sm:max-w-[300px]"
      {...props}
    />
  );
}

export function ChatPromptPreviewUseButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      rounded="xl"
      weight="semibold"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="sm"
      padding="wide"
      align="center"
      antialiased
      outlineOffset
      py="2.5"
      scaleSm="base"
      leading="normal"
      {...props}
    />
  );
}

export function ChatPromptPreviewCloseButton(props: ButtonProps) {
  return (
    <Button
      mutedWhenDisabled
      rounded="xl"
      weight="semibold"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="sm"
      padding="wide"
      align="center"
      antialiased
      outlineOffset
      fill="white"
      outlineColor="white"
      py="2.5"
      scaleSm="base"
      leading="normal"
      disabledFill="grayLight"
      className="text-slate-800 hover:bg-slate-200 active:bg-slate-300"
      {...props}
    />
  );
}
