import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import * as React from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputCustomInstructionsSettingContainerView({
  outputCustomInstructions,
  setOutputCustomInstructions,
  maxLength,
}) {
  let a = React.useId(),
    n = "" !== outputCustomInstructions.trim();
  return (
    <div
      data-element-id="output-custom-instructions-setting-container"
      className="flex flex-col gap-y-1"
    >
      <div
        data-element-id="output-custom-instructions-setting-header"
        className="flex items-center justify-start gap-2"
      >
        <label
          data-element-id="output-custom-instructions-setting-title"
          htmlFor={a}
          className="text-slate-900 dark:text-white text-base font-semibold leading-normal"
        >
          <Trans id="FRVFFv" />
        </label>
        {n ? (
          <ReactJsxRuntime.Fragment>
            <span className="bg-orange-500 w-2 h-2 rounded-full inline-block" />
            <button
              type="button"
              data-element-id="output-custom-instructions-reset-button"
              onClick={() => {
                setOutputCustomInstructions("");
              }}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline text-sm"
            >
              <Trans id="OfhWJH" />
            </button>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </div>
      <StyledTextarea
        id={a}
        data-element-id="output-custom-instructions-setting-input"
        rows={3}
        maxLength={maxLength}
        value={outputCustomInstructions}
        onChange={(e) => {
          setOutputCustomInstructions(e.target.value);
        }}
        placeholder={i18n._({
          id: "FvU5-c",
        })}
        className="py-2"
      />
    </div>
  );
}
