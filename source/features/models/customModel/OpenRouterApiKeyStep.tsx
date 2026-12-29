import type { Model, Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";

import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { OpenRouterModelList } from "../OpenRouterModelList.tsx";
import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { InlineHelpIcon } from "../ui/InlineHelpIcon.tsx";
import { MutedHintRow } from "../ui/MutedHintRow.tsx";
import type { Dispatch, SetStateAction } from "react";

interface OpenRouterApiKeyStepProps {
  translate: Translate;
  importOpenRouterModels: () => void;
  isDisabled: boolean;
  models: Model[];
  selectedOrModels: any[];
  setSelectedOrModels: (matchingModels: SetStateAction<any[]>) => void;
  setOpenRouterAPIKey: Dispatch<SetStateAction<string>>;
  openRouterAPIKey: string;
}

export function OpenRouterApiKeyStep({
  translate,
  importOpenRouterModels,
  isDisabled,
  models,
  selectedOrModels,
  setSelectedOrModels,
  setOpenRouterAPIKey,
  openRouterAPIKey,
}: OpenRouterApiKeyStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="Open Router API Key" />
        </RequiredLabel>
        <div className="flex flex-col sm:flex-row gap-2">
          <Field
            dir="ltr"
            data-element-id="custom-model-openrouter-api-key-input"
            type="password"
            disabled={isDisabled}
            value={openRouterAPIKey}
            onChange={(event) => setOpenRouterAPIKey(event.target.value)}
            placeholder={translate("Enter Open Router API Key")}
            variant="inset"
            className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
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
            className="!h-11 flex-shrink-0"
          >
            <Trans id="Check API Key" />
          </ThemedButton>
        </div>
        <MutedHintRow>
          <InlineHelpIcon />
          <p>
            <Trans id="Your API key is used to authenticate model requests and stays in your browser." />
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
    </div>
  );
}
