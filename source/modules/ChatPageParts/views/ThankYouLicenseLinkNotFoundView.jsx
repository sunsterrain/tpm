import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function ThankYouLicenseLinkNotFoundView({ onClose }) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <Text as="p" my="2" layout="center">
        <Trans id="OcnBBc" />
      </Text>
      <Text
        as="p"
        my="2"
        layout="center"
        className="text-slate-600 dark:text-slate-300"
      >
        <Trans id="bHzG7L" />
      </Text>
      <Stack mt="4" layout="wrap" align="center" justify="center" gap="2">
        <ThemedButton
          data-element-id="thank-you-license-link-close-button"
          theme="light-slate"
          onClick={onClose}
        >
          <Trans id="yz7wBu" />
        </ThemedButton>
        <ThemedButton
          as="a"
          href="/license-manager"
          data-element-id="thank-you-license-manager-link"
        >
          <Trans id="PrITul" />
        </ThemedButton>
      </Stack>
    </div>
  );
}
