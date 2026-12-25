import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { HelpCircleOutlineIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { ModelsOpenrouterSearchInput } from "../ModelsOpenrouterSearchInput.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
export function CustomModelOpenrouterApiKeyInput({
  _,
  handleClick,
  isDisabled,
  models,
  selectedOrModels,
  setSelectedOrModels,
  setValue6: setValue,
  value6: openRouterAPIKey,
}) {
  return (
    <Stack space="5">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="gIGMO1" /* Open Router API Key */ />
        </RequiredLabel>
        <Column responsiveRow gap="2">
          <input
            dir="ltr"
            data-element-id="custom-model-openrouter-api-key-input"
            type="password"
            disabled={isDisabled}
            value={openRouterAPIKey}
            onChange={(event) => setValue(event.target.value)}
            placeholder={_({
              id: "hITuUq" /* Enter Open Router API Key */,
            })}
            className={modelInputClasses}
            onKeyDown={(event) => {
              if (event.key === "Enter" && openRouterAPIKey) {
                event.preventDefault();
                handleClick();
              }
            }}
          />
          <ThemedButton
            data-element-id="custom-model-openrouter-load-button"
            onClick={handleClick}
            disabled={isDisabled || !openRouterAPIKey}
            className="!h-11 flex-shrink-0"
          >
            {isDisabled ? <LoadingSpinner /> : null}
            <span>
              <Trans id="q9j23-" /* Check API Key */ />
            </span>
          </ThemedButton>
        </Column>
        <Row
          mt="2"
          align="start"
          gap="1.5"
          textSize="xs"
          className="text-gray-500 dark:text-gray-400"
        >
          <HelpCircleOutlineIcon className="h-3.5 w-3.5 mt-[1px] flex-shrink-0" />
          <p>
            <Trans
              id="FfhpVw" /* Your API key is used to authenticate model requests and stays in your browser. */
            />
          </p>
        </Row>
      </div>
      {models.length ? (
        <ModelsOpenrouterSearchInput
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
        />
      ) : null}
    </Stack>
  );
}
