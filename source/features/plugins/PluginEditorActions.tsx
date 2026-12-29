import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import { Trans, useLingui } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { Plugin } from "../../shared/types";
import type { MouseEvent, ReactNode } from "react";

interface PluginEditorActionsProps {
  error: ReactNode;
  plugin: Plugin;
  onCanceled: (event: MouseEvent<any>) => void;
  onSave: (event: MouseEvent<any>) => void;
  loading: boolean;
  readOnly: boolean | undefined;
  isAdmin: any;
}

export function PluginEditorActions({
  error,
  plugin,
  onCanceled,
  onSave,
  loading,
  readOnly,
  isAdmin,
}: PluginEditorActionsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-wrap items-center gap-2">
      {error ? <ErrorNotice>{error}</ErrorNotice> : null}
      <div className="flex flex-wrap items-center gap-2">
        {plugin.system ? (
          <span className="text-amber-700 dark:text-amber-400 text-sm rounded-lg px-3 py-2 bg-amber-50 dark:bg-amber-500/10">
            <Trans id="This is a built-in system plugin, you can view the details but cannot edit or delete it." />
          </span>
        ) : (
          <>
            <ThemedButton
              icon={<CloseIcon className="w-4 h-4" />}
              data-element-id="plugins-editor-header-cancel-button"
              theme="light-slate"
              onClick={onCanceled}
            >
              <Trans id="Cancel" />
            </ThemedButton>
            <ThemedButton
              icon={
                loading ? (
                  <LoadingSpinner className="w-4 h-4" />
                ) : plugin.id ? null : (
                  <PlusIcon className="w-4 h-4" />
                )
              }
              data-element-id="plugins-editor-header-save-button"
              onClick={onSave}
              type="submit"
              disabled={loading || readOnly}
            >
              {isAdmin === "create" ? translate("Add plugin") : translate("Update plugin")}
            </ThemedButton>
          </>
        )}
      </div>
    </div>
  );
}
