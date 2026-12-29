import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { ImportLoadingHeading } from "../../shared/ui/text/ImportLoadingHeading.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { ImportErrorHeading } from "../../shared/ui/text/ImportErrorHeading.tsx";
import { CurrentCharacter } from "./CurrentCharacter.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { getApiOrigin } from "../../services/api/appUrls.ts";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { SaveIcon } from "../../shared/icons/libraryIcons.ts";
import type { Dispatch, SetStateAction } from "react";

interface ImportAgentsDialogViewProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  clearImportQuery: () => void;
  showHeading: boolean;
  errorText: string | null;
  responseData: any;
  chatRuntimeContext: ChatRuntime;
  importAgents: (value: { saveForLater: boolean }) => void;
  isImporting: boolean;
}

export function ImportAgentsDialogView({
  open,
  setOpen,
  clearImportQuery,
  showHeading,
  errorText,
  responseData,
  chatRuntimeContext,
  importAgents,
  isImporting,
}: ImportAgentsDialogViewProps) {
  return (
    <AppDialog
      data-element-id="agents-import-dialog"
      size="lg"
      showCloseButton={false}
      open={open}
      setOpen={(open: boolean) => {
        setOpen(open);
        if (!open) {
          clearImportQuery();
        }
      }}
    >
      <div className="p-4">
        {showHeading ? (
          <ImportLoadingHeading>
            <LoadingSpinner />
            <span>
              <Trans id="Loading AI agent..." />
            </span>
          </ImportLoadingHeading>
        ) : null}
        {errorText ? <ImportErrorHeading>{errorText}</ImportErrorHeading> : null}
        {responseData ? (
          <div className="text-lg text-center">
            <CurrentCharacter
              character={responseData?.data}
              showResetButtons={false}
              allowChange={false}
              checkPluginsAvailable={false}
              showPlugins={isChatFeatureEnabled(
                "usePlugins",
                chatRuntimeContext.serverHostConfig?.chatFeatures,
              )}
            />
            <div className="my-4 text-sm text-center">
              <a
                data-element-id="agents-import-view-link"
                className="hover:underline text-blue-500"
                href={
                  getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                  `/characters/${responseData?.id}`
                }
                target="_blank"
              >
                <Trans id="View Details" />
              </a>
            </div>
            <div className="text-center flex items-center justify-center flex-wrap gap-2">
              <ActionButton
                data-element-id="agents-import-use-button"
                onClick={() =>
                  importAgents({
                    saveForLater: false,
                  })
                }
                variant="success"
                className="gap-2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <Trans id="→ Use AI agent" />
              </ActionButton>
              <ActionButton
                icon={<SaveIcon className="w-4 h-4" />}
                data-element-id="agents-import-save-button"
                onClick={() =>
                  importAgents({
                    saveForLater: true,
                  })
                }
                className="gap-2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <Trans id="Save for later" />
              </ActionButton>
            </div>
          </div>
        ) : null}
      </div>
    </AppDialog>
  );
}
