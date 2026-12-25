import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { WARNING_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";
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
          <span className={WARNING_NOTICE_CLASS}>
            <Trans
              id="XmhWD2" /* This is a built-in system plugin, you can view the details but cannot edit or delete it. */
            />
          </span>
        ) : (
          <>
            <ThemedButton
              data-element-id="plugins-editor-header-cancel-button"
              theme="light-slate"
              onClick={onCanceled}
            >
              <CloseIcon className="w-4 h-4" />
              <span>
                <Trans id="dEgA5A" /* Cancel */ />
              </span>
            </ThemedButton>
            <ThemedButton
              data-element-id="plugins-editor-header-save-button"
              onClick={onSave}
              type="submit"
              disabled={loading || readOnly}
            >
              {loading ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : plugin.id ? null : (
                <PlusIcon className="w-4 h-4" />
              )}
              <span>
                {isAdmin === "create"
                  ? _({
                      id: "tZF1VG" /* Add plugin */,
                    })
                  : _({
                      id: "cGD2Qu" /* Update plugin */,
                    })}
              </span>
            </ThemedButton>
          </>
        )}
      </WrappingRow>
    </WrappingRow>
  );
}
