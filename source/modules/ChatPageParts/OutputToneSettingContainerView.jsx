import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputToneSettingContainerView({ outputTone, setOutputTone }) {
  return (
    <div
      data-element-id="output-tone-setting-container"
      className="flex flex-col gap-y-1"
    >
      <label
        data-element-id="output-tone-setting-title"
        htmlFor="name"
        className="text-slate-900 dark:text-white text-base font-semibold leading-normal flex items-center justify-start gap-2"
      >
        <span>
          <Trans id="uAQyzk" />
        </span>
        {"" !== outputTone ? (
          <ReactJsxRuntime.Fragment>
            <span className="bg-orange-500 w-2 h-2 rounded-full inline-block" />
            <button
              data-element-id="output-tone-setting-reset-button"
              onClick={() => {
                setOutputTone("");
              }}
              className="text-blue-500 font-semibold hover:underline text-sm"
            >
              <Trans id="OfhWJH" />
            </button>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </label>
      <select
        data-element-id="output-tone-setting-options"
        value={outputTone}
        onChange={(e) => {
          setOutputTone(e.target.value);
        }}
        className="dark:bg-slate-950 focus:outline-blue-600 focus:outline-offset-0 text-slate-900 dark:text-white text-base font-normal leading-normal py-2 ps-4 pe-2 bg-slate-100 rounded-xl border-0"
      >
        <option value={""}>
          <Trans id="ovBPCi" />
        </option>
        <option value="Authoritative">
          <Trans id="M9-N8T" />
        </option>
        <option value="Clinical">
          <Trans id="7Zfhs6" />
        </option>
        <option value="Cold">
          <Trans id="56QffO" />
        </option>
        <option value="Confident">
          <Trans id="zNPkaU" />
        </option>
        <option value="Cynical">
          <Trans id="6eagIY" />
        </option>
        <option value="Emotional">
          <Trans id="xCCCRp" />
        </option>
        <option value="Empathetic">
          <Trans id="rzMql_" />
        </option>
        <option value="Formal">
          <Trans id="BbNHZY" />
        </option>
        <option value="Friendly">
          <Trans id="Gq7H1m" />
        </option>
        <option value="Humorous">
          <Trans id="4Nl9R0" />
        </option>
        <option value="Informal">
          <Trans id="n668ni" />
        </option>
        <option value="Ironic">
          <Trans id="127v3Z" />
        </option>
        <option value="Optimistic">
          <Trans id="rnF-lT" />
        </option>
        <option value="Pessimistic">
          <Trans id="Dc1wVa" />
        </option>
        <option value="Playful">
          <Trans id="jzYyPY" />
        </option>
        <option value="Sarcastic">
          <Trans id="K6tmBZ" />
        </option>
        <option value="Serious">
          <Trans id="OI539Y" />
        </option>
        <option value="Sympathetic">
          <Trans id="XerTC6" />
        </option>
        <option value="Tentative">
          <Trans id="3WYP3r" />
        </option>
        <option value="Warm">
          <Trans id="Wtu1aS" />
        </option>
      </select>
    </div>
  );
}
