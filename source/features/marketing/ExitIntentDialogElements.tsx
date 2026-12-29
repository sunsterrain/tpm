import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ExitGiftEmoji(props: StackProps) {
  return <Box textAlign="center" my="4" className="text-6xl animate-wave" {...props} />;
}

export function ExitOfferGradientText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold"
      {...props}
    />
  );
}

export function ExitIntentEmailInput(props: FieldProps) {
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

export function ExitIntentSubscribeButton(props: ButtonProps) {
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

export function ExitOfferPrivacyNote(props: StackProps) {
  return <Stack textSize="xs" textAlign="center" my="2" tone="captionGray" {...props} />;
}
