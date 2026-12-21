import { Trans } from "@lingui/react";
import { DynamicImportReloadButton } from "../../components/buttons/DynamicImportReloadButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function DynamicImportReloadButtonView({ error, pastDelay }) {
  return error ? (
    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
      <Trans id="fWsBTs" />
      <DynamicImportReloadButton
        type="button"
        onClick={() => window.location.reload()}
      >
        <Trans id="HpK_8d" />
      </DynamicImportReloadButton>
    </div>
  ) : pastDelay ? (
    <div className="flex items-center justify-center p-8 text-gray-400">
      <LoadingSpinner />
    </div>
  ) : null;
}
