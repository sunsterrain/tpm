import { AppDialog } from "../../Dialog.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { ModelAndProviderIcons } from "../../providers/ModelAndProviderIcons.jsx";
import { GrayCaption } from "../../components/common/GrayCaption.jsx";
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
  let modelInfo;
  return (
    <AppDialog
      data-element-id="chat-model-info-dialog"
      open={!!model}
      setOpen={setModel}
      wide={!!fallbackCharacter}
    >
      {model
        ? ((modelInfo = getModelInfo(model)),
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
          ))
        : null}
    </AppDialog>
  );
}
