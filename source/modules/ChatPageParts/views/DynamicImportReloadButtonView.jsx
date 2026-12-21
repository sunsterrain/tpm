import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function DynamicImportReloadButtonView({ error, pastDelay }) {
  return error ? (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      textSize="sm"
      textAlign="center"
      className="p-8 text-gray-500 dark:text-gray-400"
    >
      <Trans id="fWsBTs" />
      <Button
        data-element-id="dynamic-import-reload-button"
        type="button"
        onClick={() => window.location.reload()}
        variant="link"
        weight="medium"
      >
        <Trans id="HpK_8d" />
      </Button>
    </Stack>
  ) : pastDelay ? (
    <Stack
      layout="row"
      align="center"
      justify="center"
      className="p-8 text-gray-400"
    >
      <LoadingSpinner />
    </Stack>
  ) : null;
}
