import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ImportLoadingHeading } from "../../shared/ui/text/ImportLoadingHeading.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { ImportErrorHeading } from "../../shared/ui/text/ImportErrorHeading.jsx";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { getApiOrigin } from "../../services/api/appUrls.js";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { SaveIcon } from "../../shared/icons/libraryIcons.js";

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
}) {
  return (
    <AppDialog
      data-element-id="agents-import-dialog"
      size="lg"
      showCloseButton={false}
      open={open}
      setOpen={(open) => {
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
                <SaveIcon className="w-4 h-4" />
                <span>
                  <Trans id="n89h5a" /* Save for later */ />
                </span>
              </ActionButton>
            </CenteredActions>
          </Stack>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
