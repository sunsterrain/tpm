import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function EnterYourApiKeyHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      align="center"
      scale="xl"
      weight="bold"
      layout="row"
      extraClassName="justify-center"
      gap="2"
      {...props}
    />
  );
}

export function ApiKeyErrorText(props: StackProps) {
  return <Box textSize="sm" mt="4" tone="error" breakAll {...props} />;
}

export function ApiKeysProviderCancelButton(props: ButtonProps) {
  return (
    <Button
      layout="inlineRow"
      padding="md"
      scale="sm"
      weight="medium"
      rounded="md"
      tone="captionGray"
      focusRing
      extraClassName="focus:ring-blue-500"
      gap="space1"
      {...props}
    />
  );
}
