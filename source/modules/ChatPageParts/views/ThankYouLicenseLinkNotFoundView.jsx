import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function ThankYouLicenseLinkNotFoundView({ onClose }) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <Text as="p" layout="center" className="my-2">
        <Trans id="OcnBBc" />
      </Text>
      <p className="my-2 text-center text-slate-600 dark:text-slate-300">
        <Trans id="bHzG7L" />
      </p>
      <Stack
        layout="wrap"
        align="center"
        justify="center"
        gap="2"
        className="mt-4"
      >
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
