import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Heading } from "../../components/ui/Heading.jsx";

export function ChatSpaceBackgroundCard(props) {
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

export function PinnedMessagesHeading(props) {
  return (
    <Heading
      level={3}
      scale="lg"
      weight="semibold"
      layout="center"
      {...props}
    />
  );
}

export function InputQueueDock(props) {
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

export function ChatPromptPreviewUseButton(props) {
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

export function ChatPromptPreviewCloseButton(props) {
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
