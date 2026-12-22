import { Trans } from "@lingui/react";
import "react/jsx-runtime";
import { Column } from "../components/ui/Column.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { NameFieldLabel } from "../components/blocks/NameFieldLabel.jsx";
export function OutputToneSettingContainerView({ outputTone, setOutputTone }) {
  return (
    <Column data-element-id="output-tone-setting-container" gapY="1">
      <NameFieldLabel
        data-element-id="output-tone-setting-title"
        label={<Trans id="uAQyzk" />}
      >
        {outputTone !== "" ? (
          <>
            <OrangeDot />
            <LinkButton
              data-element-id="output-tone-setting-reset-button"
              onClick={() => {
                setOutputTone("");
              }}
              weight="semibold"
              scale="sm"
            >
              <Trans id="OfhWJH" />
            </LinkButton>
          </>
        ) : null}
      </NameFieldLabel>
      <SelectField
        data-element-id="output-tone-setting-options"
        value={outputTone}
        onChange={(event) => {
          setOutputTone(event.target.value);
        }}
        variant="dark"
        rounded="xl"
        layout="flat"
        padding="y2"
        text="base"
        className="leading-normal ps-4 pe-2"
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
      </SelectField>
    </Column>
  );
}
