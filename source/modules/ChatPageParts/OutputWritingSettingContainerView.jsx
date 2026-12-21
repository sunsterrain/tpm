import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputWritingSettingContainerView({
  outputStyle,
  setOutputStyle,
}) {
  return (
    <div
      data-element-id="output-writing-setting-container"
      className="flex flex-col gap-y-1"
    >
      <label
        data-element-id="output-writing-setting-title"
        htmlFor="name"
        className="text-slate-900 dark:text-white text-base font-semibold leading-normal flex items-center justify-start gap-2"
      >
        <span>
          <Trans id="R2ZXpR" />
        </span>
        {"" !== outputStyle ? (
          <ReactJsxRuntime.Fragment>
            <span className="bg-orange-500 w-2 h-2 rounded-full inline-block" />
            <button
              data-element-id="output-writing-setting-reset-button"
              onClick={() => {
                setOutputStyle("");
              }}
              className="text-blue-500 font-semibold hover:underline text-sm"
            >
              <Trans id="OfhWJH" />
            </button>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </label>
      <select
        data-element-id="output-writing-setting-options"
        value={outputStyle}
        onChange={(e) => {
          setOutputStyle(e.target.value);
        }}
        className="dark:bg-slate-950 focus:outline-blue-600 focus:outline-offset-0 text-slate-900 dark:text-white text-base font-normal leading-normal py-2 ps-4 pe-2 bg-slate-100 rounded-xl border-0"
      >
        <option value={""}>
          <Trans id="ovBPCi" />
        </option>
        <option value="Academic">
          <Trans id="ChasOQ" />
        </option>
        <option value="Analytical">
          <Trans id="-Bu_ke" />
        </option>
        <option value="Argumentative">
          <Trans id="JeWEj-" />
        </option>
        <option value="Conversational">
          <Trans id="hzExWo" />
        </option>
        <option value="Creative">
          <Trans id="0xD_Jm" />
        </option>
        <option value="Critical">
          <Trans id="J5nbej" />
        </option>
        <option value="Descriptive">
          <Trans id="42aQMm" />
        </option>
        <option value="Epigrammatic">
          <Trans id="npLws9" />
        </option>
        <option value="Epistolary">
          <Trans id="QhCUtA" />
        </option>
        <option value="Expository">
          <Trans id="MHwMyE" />
        </option>
        <option value="Informative">
          <Trans id="xazJTP" />
        </option>
        <option value="Instructive">
          <Trans id="2oyZ_L" />
        </option>
        <option value="Journalistic">
          <Trans id="lulNQ0" />
        </option>
        <option value="Metaphorical">
          <Trans id="Uo2nri" />
        </option>
        <option value="Narrative">
          <Trans id="Sn9236" />
        </option>
        <option value="Persuasive">
          <Trans id="jAz6__" />
        </option>
        <option value="Poetic">
          <Trans id="mcGYQP" />
        </option>
        <option value="Satirical">
          <Trans id="4uPDxA" />
        </option>
        <option value="Technical">
          <Trans id="wanXT9" />
        </option>
      </select>
    </div>
  );
}
