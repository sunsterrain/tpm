import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.jsx";
import { SecretInput } from "../../shared/ui/SecretInput.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function McpTypeTile(props) {
  return (
    <Stack
      fill="slate"
      box="8"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      tone="slateBody"
      className="dark:text-white"
      {...props}
    />
  );
}

export function McpTypeInitials(props) {
  return (
    <Text
      scale="tiny"
      weight="semibold"
      extraClassName="bg-blue-100 text-blue-800"
      px="1.5"
      py="0.5"
      rounded="full"
      {...props}
    />
  );
}

export function ConnectorUrlCard({ unsaved, ...props }) {
  return (
    <Box
      fill="raised"
      space="4"
      padding="4"
      rounded="lg"
      textSize="sm"
      bordered
      line="medium"
      shadow="md"
      className={joinClassNames(
        "dark:border-gray-500",
        unsaved ? "outline outline-2 outline-orange-500" : "",
      )}
      {...props}
    />
  );
}

export function PluginsMcpConnectorTokenSecretField(props) {
  return (
    <SecretInput
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
      {...props}
    />
  );
}
