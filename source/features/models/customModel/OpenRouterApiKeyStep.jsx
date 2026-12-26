import { Field } from "../../../shared/ui/Field.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { OpenRouterModelList } from "../OpenRouterModelList.jsx";
import { RequiredLabel } from "../ui/RequiredLabel.jsx";
import { InlineHelpIcon } from "../ui/InlineHelpIcon.jsx";
import { MutedHintRow } from "../ui/MutedHintRow.jsx";

export function OpenRouterApiKeyStep({
  _,
  importOpenRouterModels,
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
          <Field
            dir="ltr"
            data-element-id="custom-model-openrouter-api-key-input"
            type="password"
            disabled={isDisabled}
            value={openRouterAPIKey}
            onChange={(event) => setOpenRouterAPIKey(event.target.value)}
            placeholder={_({
              id: "hITuUq" /* Enter Open Router API Key */,
            })}
            variant="inset"
            rounded="xl"
            padding="x4"
            fullWidth
            text="sm"
            borderless
            h="11"
            focusRing="2"
            disabledCursor="default"
            placeholderOpacity="50"
            onKeyDown={(event) => {
              if (event.key === "Enter" && openRouterAPIKey) {
                event.preventDefault();
                importOpenRouterModels();
              }
            }}
          />
          <ThemedButton
            loading={isDisabled}
            data-element-id="custom-model-openrouter-load-button"
            onClick={importOpenRouterModels}
            disabled={isDisabled || !openRouterAPIKey}
            height="11"
            className="flex-shrink-0"
          >
            <Trans id="q9j23-" /* Check API Key */ />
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
        <OpenRouterModelList
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
        />
      ) : null}
    </Stack>
  );
}
