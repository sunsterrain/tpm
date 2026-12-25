import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Heading } from "../components/ui/Heading.jsx";

export function EnterYourApiKeyHeading(props) {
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

export function ApiKeyErrorText(props) {
  return <Box textSize="sm" mt="4" tone="error" breakAll {...props} />;
}

export function ApiKeysProviderCancelButton(props) {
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
