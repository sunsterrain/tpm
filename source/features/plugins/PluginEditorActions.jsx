import { Text } from "../../shared/ui/Text.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { Trans, useLingui } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";

export function PluginEditorActions({
  error,
  plugin,
  onCanceled,
  onSave,
  loading,
  readOnly,
  isAdmin,
}) {
  const { _ } = useLingui();
  return (
    <WrappingRow align="center" gap="2">
      {error ? <ErrorNotice>{error}</ErrorNotice> : null}
      <WrappingRow align="center" gap="2">
        {plugin.system ? (
          <Text
            tone="amber-700 | amber-400"
            scale="sm"
            rounded="lg"
            px="3"
            py="2"
            className="bg-amber-50 dark:bg-amber-500/10"
          >
            <Trans
              id="XmhWD2" /* This is a built-in system plugin, you can view the details but cannot edit or delete it. */
            />
          </Text>
        ) : (
          <>
            <ThemedButton
              icon={<CloseIcon size="4" />}
              data-element-id="plugins-editor-header-cancel-button"
              theme="light-slate"
              onClick={onCanceled}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              icon={
                loading ? (
                  <LoadingSpinner className="w-4 h-4" />
                ) : plugin.id ? null : (
                  <PlusIcon size="4" />
                )
              }
              data-element-id="plugins-editor-header-save-button"
              onClick={onSave}
              type="submit"
              disabled={loading || readOnly}
            >
              {isAdmin === "create"
                ? _({
                    id: "tZF1VG" /* Add plugin */,
                  })
                : _({
                    id: "cGD2Qu" /* Update plugin */,
                  })}
            </ThemedButton>
          </>
        )}
      </WrappingRow>
    </WrappingRow>
  );
}
