import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ImportLoadingHeading } from "../../shared/ui/text/ImportLoadingHeading.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans } from "@lingui/react";
import { ImportErrorHeading } from "../../shared/ui/text/ImportErrorHeading.tsx";
import { CurrentCharacter } from "./CurrentCharacter.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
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
      <Stack padding="4">
        {showHeading ? (
          <ImportLoadingHeading>
            <LoadingSpinner />
            <span>
              <Trans id="JcNZht" /* Loading AI agent... */ />
            </span>
          </ImportLoadingHeading>
        ) : null}
        {errorText ? <ImportErrorHeading>{errorText}</ImportErrorHeading> : null}
        {responseData ? (
          <Stack textSize="lg" textAlign="center">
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
            <Stack my="4" textSize="sm" textAlign="center">
              <TextLink
                data-element-id="agents-import-view-link"
                variant="link"
                href={
                  getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                  `/characters/${responseData?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" /* View Details */ />
              </TextLink>
            </Stack>
            <CenteredActions wrapItems gap="2">
              <ActionButton
                data-element-id="agents-import-use-button"
                onClick={() =>
                  importAgents({
                    saveForLater: false,
                  })
                }
                variant="success"
                gap="2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <Trans id="a_CfFR" /* → Use AI agent */ />
              </ActionButton>
              <ActionButton
                icon={<SaveIcon className="w-4 h-4" />}
                data-element-id="agents-import-save-button"
                onClick={() =>
                  importAgents({
                    saveForLater: true,
                  })
                }
                gap="2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <Trans id="n89h5a" /* Save for later */ />
              </ActionButton>
            </CenteredActions>
          </Stack>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
