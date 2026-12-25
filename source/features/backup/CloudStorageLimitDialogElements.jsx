import { Button } from "../../shared/ui/Button.jsx";
import { Field } from "../../shared/ui/Field.jsx";
import { Label } from "../../shared/ui/Label.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function CloudStorageLimitBackButton(props) {
  return (
    <Button
      layout="row"
      tone="body"
      hoverTone="strong"
      gap="1"
      scale="sm"
      w="fit"
      {...props}
    />
  );
}

export function StorageWarningTile(props) {
  return (
    <Stack
      box="10"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      className="bg-orange-100 dark:bg-orange-900/30"
      {...props}
    />
  );
}

export function DontShowThisAgainLabel(props) {
  return (
    <Label
      tone="soft"
      layout="row"
      align="center"
      gap="2"
      textSize="xs"
      fitWidth
      cursor="pointer"
      {...props}
    />
  );
}

export function CloudStorageLimitDontShowAgainCheckbox(props) {
  return (
    <Field
      rounded="sm"
      lineColor="slate"
      focusRing="blue"
      className="dark:border-slate-600 text-blue-600"
      {...props}
    />
  );
}
