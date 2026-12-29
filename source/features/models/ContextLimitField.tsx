import { Row } from "../../shared/ui/Row.tsx";
import { Trans, useLingui } from "@lingui/react";
import {
  ModelSettingsContextLimitResetButton,
  ContextLimitHint,
} from "./ModelParametersEditorElements.tsx";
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
  const { _ } = useLingui();
  return (
    <div>
      <Row weight="semibold" gapX="2" wrapItems antialiased wrapItemsSm="nowrap">
        <span>
          <Trans id="7ki9Qg" /* Context limit: */ />{" "}
          {Number(contextLimit) === 0
            ? _({
                id: "kS_gaE" /* (All) */,
              })
            : contextLimit}
        </span>
        {readOnly ? null : (
          <ModelSettingsContextLimitResetButton
            data-element-id="model-settings-context-limit-reset-button"
            onClick={() =>
              onPatchModelParameters({
                contextLimit: defaultModelParameters.contextLimit,
              })
            }
          >
            (<Trans id="L-rMC9" /* Reset to default */ />)
          </ModelSettingsContextLimitResetButton>
        )}
      </Row>
      <ContextLimitHint>
        <Trans
          id="k2UV77" /* The number of messages to include in the context for the AI assistant. When set to 1, the... */
        />
      </ContextLimitHint>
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
              <Trans id="98vSRA" /* All Previous Messages */ />
            ) : (
              <Trans
                id="rt-E3q"
                /* Last {i} messages */ values={{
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
