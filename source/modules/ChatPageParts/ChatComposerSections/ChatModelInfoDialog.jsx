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
  value21,
}) {
  let value5;
  return (
    <AppDialog
      data-element-id="chat-model-info-dialog"
      open={!!model}
      setOpen={setModel}
      wide={!!fallbackCharacter}
    >
      {model
        ? ((value5 = getModelInfo(model)),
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
              {value5 && isChatFeatureEnabled("modelSettings", chatFeatures) ? (
                <div>
                  <CenteredRow gap="2">
                    <div>
                      <ModelAndProviderIcons
                        size="medium"
                        model={model}
                        defaultURL={value21}
                      />
                    </div>
                    <div>
                      <Stack textSize="base" weight="semibold">
                        {value5.title}
                      </Stack>
                      <GrayCaption>{value5.modelID}</GrayCaption>
                    </div>
                  </CenteredRow>
                  <Stack mt="4">{value5?.details}</Stack>
                </div>
              ) : (
                <div>
                  {customBrandSection ? (
                    customBrandSection()
                  ) : (
                    <Stack textAlign="center">
                      <Trans id="INI7x0" />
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
