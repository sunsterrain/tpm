import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";

import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";

import { ModelsOpenrouterSearchInput } from "../ModelsOpenrouterSearchInput.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
import { InlineHelpIcon } from "../../components/icons/InlineHelpIcon.jsx";
import { MutedHintRow } from "../../components/layout/MutedHintRow.jsx";
export function CustomModelOpenrouterApiKeyInput({
  _,
  handleClick,
  isDisabled,
  models,
  selectedOrModels,
  setSelectedOrModels,
  setOpenRouterAPIKey,
  openRouterAPIKey,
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
            onChange={(event) => setOpenRouterAPIKey(event.target.value)}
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
            height="11"
            className="flex-shrink-0"
          >
            {isDisabled ? <LoadingSpinner /> : null}
            <span>
              <Trans id="q9j23-" /* Check API Key */ />
            </span>
          </ThemedButton>
        </Column>
        <MutedHintRow>
          <InlineHelpIcon />
          <p>
            <Trans
              id="FfhpVw" /* Your API key is used to authenticate model requests and stays in your browser. */
            />
          </p>
        </MutedHintRow>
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
