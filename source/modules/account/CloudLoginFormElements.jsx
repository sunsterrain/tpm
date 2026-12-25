import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function FasterLoginWithPasskeysSection(props) {
  return (
    <Stack
      textSize="xl"
      weight="semibold"
      textAlign="center"
      my="4"
      {...props}
    />
  );
}

export function LoginEmailDisplay(props) {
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

export function LoginCodeInput(props) {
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

export function LoginCancelCodeButton(props) {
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
