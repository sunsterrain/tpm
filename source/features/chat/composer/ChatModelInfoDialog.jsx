import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { GrayCaption } from "../../../shared/ui/common/GrayCaption.jsx";
import { Trans } from "@lingui/react";

export function ChatModelInfoDialog({
  allPlugins,
  canUseTemporaryChats,
  chatFeatures,
  customBrandSection,
  fallbackCharacter,
  getModelInfo,
  memories,
  model,
  responseModels,
  setModel,
  activeBotAvatarURL,
}) {
  const modelInfo = model ? getModelInfo(model) : undefined;
  return (
    <AppDialog
      data-element-id="chat-model-info-dialog"
      open={!!model}
      setOpen={setModel}
      wide={!!fallbackCharacter}
    >
      {model ? (
        fallbackCharacter ? (
          <CurrentCharacter
            character={fallbackCharacter}
            installedPlugins={allPlugins}
            responseModels={responseModels}
            allowChange={false}
            showDetails={true}
            modelTitle={getModelInfo(fallbackCharacter.defaultModel)?.title}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={memories}
            canUseTemporaryChats={canUseTemporaryChats}
          />
        ) : (
          <div>
            {modelInfo &&
            isChatFeatureEnabled("modelSettings", chatFeatures) ? (
              <div>
                <CenteredRow gap="2">
                  <div>
                    <ModelAndProviderIcons
                      size="medium"
                      model={model}
                      defaultURL={activeBotAvatarURL}
                    />
                  </div>
                  <div>
                    <Stack textSize="base" weight="semibold">
                      {modelInfo.title}
                    </Stack>
                    <GrayCaption>{modelInfo.modelID}</GrayCaption>
                  </div>
                </CenteredRow>
                <Stack mt="4">{modelInfo?.details}</Stack>
              </div>
            ) : (
              <div>
                {customBrandSection ? (
                  customBrandSection()
                ) : (
                  <Stack textAlign="center">
                    <Trans id="INI7x0" /* No information available */ />
                  </Stack>
                )}
              </div>
            )}
          </div>
        )
      ) : null}
    </AppDialog>
  );
}
