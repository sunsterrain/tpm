import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { PluginAlreadyInstalledWarning } from "./PluginImportDialogElements.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { v4 as uuidv4 } from "uuid";

export function PluginImportConfirmation({
  importedPlugin,
  sharedPluginID,
  chatRuntimeContext,
  isAlreadyInstalled,
  onImport,
  setInstalledPlugins,
  setOpen,
  isDisabled,
}) {
  return (
    <Stack textSize="lg" textAlign="center">
      <Stack my="4" textSize="lg" textAlign="center">
        <Trans
          id="zjeHGx"
          /* Import Plugin <0>{0}</0>? */ values={{
            0: importedPlugin?.data?.title,
          }}
          components={{
            0: <b />,
          }}
        />
      </Stack>
      <Stack mt="4" textSize="lg" textAlign="center">
        <TextLink
          data-element-id="plugins-import-source-link"
          variant="link"
          href={
            PluginImportAndValidation.GITHUB_PLUGIN_REGEX.test(sharedPluginID)
              ? importedPlugin.data?.githubURL
              : getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                `/plugins/${importedPlugin?.id}`
          }
          target="_blank"
        >
          <Trans id="SZw9tS" /* View Details */ />
        </TextLink>
      </Stack>
      {isAlreadyInstalled && (
        <PluginAlreadyInstalledWarning>
          <Trans
            id="q1Iujb"
            /* <0>⚠️ Important: </0>You already have this plugin. <1/> (ID: {0}).<2/><3/>Do you want to r... */ values={{
              0: importedPlugin.data.id,
            }}
            components={{
              0: <b />,
              1: <br />,
              2: <br />,
              3: <br />,
            }}
          />
        </PluginAlreadyInstalledWarning>
      )}
      <CenteredActions mt="6" wrapItems gap="2">
        <ActionButton
          data-element-id="plugins-import-confirm-button"
          onClick={() => {
            if (onImport) {
              onImport({
                ...importedPlugin.data,
                internalPlugin: undefined,
              });
            } else {
              setInstalledPlugins((previousInstalledPlugins = []) => [
                ...previousInstalledPlugins.filter(
                  (previousInstalledPlugin) =>
                    previousInstalledPlugin.id !== importedPlugin.data.id,
                ),
                {
                  ...importedPlugin.data,
                  uuid: uuidv4(),
                  syncedAt: null,
                  createdAt: new Date(),
                  internalPlugin: undefined,
                },
              ]);
            }
            setOpen(false);
          }}
          gap="2"
          scale="base"
          disabled={isDisabled}
        >
          {isAlreadyInstalled ? (
            <Trans id="2iY5s_" /* Import & Replace */ />
          ) : (
            <Trans id="T_YuOx" /* Import Plugin */ />
          )}
        </ActionButton>
        <ActionButton
          data-element-id="plugins-import-cancel-button"
          onClick={() => setOpen(false)}
          variant="danger"
          gap="2"
          scale="base"
          disabled={isDisabled}
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ActionButton>
      </CenteredActions>
    </Stack>
  );
}
