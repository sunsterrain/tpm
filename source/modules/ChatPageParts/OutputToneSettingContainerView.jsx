import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButtonSmall } from "../components/common/LinkButtonSmall.jsx";
import { RoundedSelect } from "../components/common/RoundedSelect.jsx";
export function OutputToneSettingContainerView({ outputTone, setOutputTone }) {
  return (
    <Stack
      data-element-id="output-tone-setting-container"
      layout="column"
      gapY="1"
    >
      <FieldLabel
        data-element-id="output-tone-setting-title"
        htmlFor="name"
        className="text-slate-900 dark:text-white"
        scale="base"
        weight="semibold"
        leading="normal"
        layout="rowStart"
        gap="2"
      >
        <span>
          <Trans id="uAQyzk" />
        </span>
        {"" !== outputTone ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <LinkButtonSmall
              data-element-id="output-tone-setting-reset-button"
              onClick={() => {
                setOutputTone("");
              }}
            >
              <Trans id="OfhWJH" />
            </LinkButtonSmall>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </FieldLabel>
      <RoundedSelect
        data-element-id="output-tone-setting-options"
        value={outputTone}
        onChange={(event) => {
          setOutputTone(event.target.value);
        }}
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
      </RoundedSelect>
    </Stack>
  );
}
