import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { Trans, useLingui } from "@lingui/react";

import { defaultModelParameters } from "./modelDefaults.ts";
import { ModelParameterSelect } from "./ui/ModelParameterSelect.tsx";

interface ContextLimitFieldProps {
  contextLimit: number | undefined;
  readOnly: boolean | undefined;
  onPatchModelParameters: (args: { contextLimit: number }) => void;
}

export function ContextLimitField({
  contextLimit,
  readOnly,
  onPatchModelParameters,
}: ContextLimitFieldProps) {
  const { _: translate } = useLingui();
  return (
    <div>
      <div className="flex items-center font-semibold gap-x-2 flex-wrap antialiased sm:flex-nowrap">
        <span>
          <Trans id="Context limit:" />{" "}
          {Number(contextLimit) === 0 ? translate("(All)") : contextLimit}
        </span>
        {readOnly ? null : (
          <LinkButton
            variant="linkAuto"
            className="font-semibold text-xs antialiased"
            data-element-id="model-settings-context-limit-reset-button"
            onClick={() =>
              onPatchModelParameters({
                contextLimit: defaultModelParameters.contextLimit,
              })
            }
          >
            (<Trans id="Reset to default" />)
          </LinkButton>
        )}
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 mb-2">
        <Trans id="The number of messages to include in the context for the AI assistant. When set to 1, the AI assistant will only see and remember the most recent message." />
      </div>
      <ModelParameterSelect
        data-element-id="context-limit-select"
        value={contextLimit}
        onChange={(event) =>
          onPatchModelParameters({
            contextLimit: Number(event.target.value),
          })
        }
      >
        {Array.from(Array(101).keys()).map((item) => (
          <option value={item} key={item}>
            {item === 0 ? (
              <Trans id="All Previous Messages" />
            ) : (
              <Trans
                id="{i, plural, one {Last # message} other {Last # messages}}"
                values={{
                  i: item,
                }}
              />
            )}
          </option>
        ))}
      </ModelParameterSelect>
    </div>
  );
}
