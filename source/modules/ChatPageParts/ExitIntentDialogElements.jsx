import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ExitGiftEmoji(props) {
  return (
    <Box
      textAlign="center"
      my="4"
      className="text-6xl animate-wave"
      {...props}
    />
  );
}

export function ExitOfferGradientText(props) {
  return (
    <span
      className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold"
      {...props}
    />
  );
}

export function ExitIntentEmailInput(props) {
  return (
    <Field
      rounded="md"
      layout="none"
      padding="x4"
      fullWidth
      text="base"
      weight="semibold"
      py="2"
      mt="4"
      lineColor="gray300"
      bordered
      focusRing="blue"
      className="text-center focus:ring-2 focus:ring-offset-2 text-gray-900"
      {...props}
    />
  );
}

export function ExitIntentSubscribeButton(props) {
  return (
    <Button
      variant="primaryFlat"
      rounded="md"
      weight="semibold"
      fullWidth
      focusRing
      scale="base"
      padding="md"
      align="center"
      focusRingColor="blue"
      className="mt-4"
      {...props}
    />
  );
}

export function ExitOfferPrivacyNote(props) {
  return (
    <Stack
      textSize="xs"
      textAlign="center"
      my="2"
      tone="captionGray"
      {...props}
    />
  );
}
