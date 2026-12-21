import { Stack } from "../../components/ui/Stack.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { HelpCircleOutlineIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { ModelsOpenrouterSearchInputView } from "../ModelsOpenrouterSearchInputView.jsx";
export function CustomModelOpenrouterApiKeyInput({
  _,
  handleClick,
  isDisabled,
  models,
  selectedOrModels,
  setSelectedOrModels,
  setValue6,
  value6,
}) {
  return (
    <Stack space="5">
      <div>
        <label className={formLabelClasses}>
          <Trans id="gIGMO1" />{" "}
          <Text as="span" tone="error">
            *
          </Text>
        </label>
        <Stack layout="column" gap="2" className="sm:flex-row">
          <input
            dir="ltr"
            data-element-id="custom-model-openrouter-api-key-input"
            type="password"
            disabled={isDisabled}
            value={value6}
            onChange={(event) => setValue6(event.target.value)}
            placeholder={_({
              id: "hITuUq",
            })}
            className={modelInputClasses}
            onKeyDown={(event) => {
              if ("Enter" === event.key && value6) {
                event.preventDefault();
                handleClick();
              }
            }}
          />
          <ThemedButton
            data-element-id="custom-model-openrouter-load-button"
            onClick={handleClick}
            disabled={isDisabled || !value6}
            className="!h-11 flex-shrink-0"
          >
            {isDisabled ? <LoadingSpinner /> : null}
            <span>
              <Trans id="q9j23-" />
            </span>
          </ThemedButton>
        </Stack>
        <div className="mt-2 flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <HelpCircleOutlineIcon className="h-3.5 w-3.5 mt-[1px] flex-shrink-0" />
          <p>
            <Trans id="FfhpVw" />
          </p>
        </div>
      </div>
      {models.length ? (
        <ModelsOpenrouterSearchInputView
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
        />
      ) : null}
    </Stack>
  );
}
