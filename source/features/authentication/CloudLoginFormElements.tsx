import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function FasterLoginWithPasskeysSection(props: StackProps) {
  return <Stack textSize="xl" weight="semibold" textAlign="center" my="4" {...props} />;
}

export function LoginEmailDisplay(props: StackProps) {
  return (
    <Stack
      weight="semibold"
      textSize="lg"
      padding="2"
      textAlign="center"
      fill="grayMist"
      my="2"
      rounded="md"
      extraClassName="dark:bg-gray-700"
      {...props}
    />
  );
}

export function LoginCodeInput(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      rounded="md"
      layout="none"
      padding="y2"
      fullWidth
      px="3"
      className="text-xl text-center"
      {...props}
    />
  );
}

export function LoginCancelCodeButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="2"
      focusRing
      transition="colors"
      scale="sm"
      padding="cozy"
      border
      disabledCursor
      tone="black"
      line="transparent"
      disabledFill="gray"
      className="disabled:text-white"
      {...props}
    />
  );
}
