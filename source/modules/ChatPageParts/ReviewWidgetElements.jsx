import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Row } from "../components/ui/Row.jsx";

export function ReviewWidgetPanel(props) {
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
      {...props}
    />
  );
}

export function ShareYourExperienceCard(props) {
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

export function ShareYourExperienceHeading(props) {
  return <Heading level={3} scale="lg" fullWidth layout="center" {...props} />;
}

export function ReviewWidgetCloseButton(props) {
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

export function ReviewDivider(props) {
  return (
    <Box
      my="4"
      borderTop
      line="medium"
      opacity="half"
      className="w-1/4"
      {...props}
    />
  );
}

export function ReviewWidgetSnoozeButton(props) {
  return (
    <IconButton
      tone="whiteSoft"
      hoverTone="white"
      layout="row"
      gap="1"
      {...props}
    />
  );
}

export function HowsTypingMindWorkingForYouHeading(props) {
  return <Heading level={3} mt="1" scale="lg" weight="medium" {...props} />;
}

export function GoodRow(props) {
  return <Row justify="center" gap="4" mt="4" align="none" {...props} />;
}

export function ReviewWidgetIdeasLink(props) {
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
