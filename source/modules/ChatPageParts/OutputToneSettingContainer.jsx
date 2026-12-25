import { Trans } from "@lingui/react";
import { Column } from "../components/ui/Column.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { NameFieldLabel } from "../components/blocks/NameFieldLabel.jsx";
export function OutputToneSettingContainer({ outputTone, setOutputTone }) {
  return (
    <Column data-element-id="output-tone-setting-container" gapY="1">
      <NameFieldLabel
        data-element-id="output-tone-setting-title"
        label={<Trans id="uAQyzk" /* Tone */ />}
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
              <Trans id="OfhWJH" /* Reset */ />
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
        ps="4"
        pe="2"
        leading="normal"
      >
        <option value={""}>
          <Trans id="ovBPCi" /* Default */ />
        </option>
        <option value="Authoritative">
          <Trans id="M9-N8T" /* Authoritative */ />
        </option>
        <option value="Clinical">
          <Trans id="7Zfhs6" /* Clinical */ />
        </option>
        <option value="Cold">
          <Trans id="56QffO" /* Cold */ />
        </option>
        <option value="Confident">
          <Trans id="zNPkaU" /* Confident */ />
        </option>
        <option value="Cynical">
          <Trans id="6eagIY" /* Cynical */ />
        </option>
        <option value="Emotional">
          <Trans id="xCCCRp" /* Emotional */ />
        </option>
        <option value="Empathetic">
          <Trans id="rzMql_" /* Empathetic */ />
        </option>
        <option value="Formal">
          <Trans id="BbNHZY" /* Formal */ />
        </option>
        <option value="Friendly">
          <Trans id="Gq7H1m" /* Friendly */ />
        </option>
        <option value="Humorous">
          <Trans id="4Nl9R0" /* Humorous */ />
        </option>
        <option value="Informal">
          <Trans id="n668ni" /* Informal */ />
        </option>
        <option value="Ironic">
          <Trans id="127v3Z" /* Ironic */ />
        </option>
        <option value="Optimistic">
          <Trans id="rnF-lT" /* Optimistic */ />
        </option>
        <option value="Pessimistic">
          <Trans id="Dc1wVa" /* Pessimistic */ />
        </option>
        <option value="Playful">
          <Trans id="jzYyPY" /* Playful */ />
        </option>
        <option value="Sarcastic">
          <Trans id="K6tmBZ" /* Sarcastic */ />
        </option>
        <option value="Serious">
          <Trans id="OI539Y" /* Serious */ />
        </option>
        <option value="Sympathetic">
          <Trans id="XerTC6" /* Sympathetic */ />
        </option>
        <option value="Tentative">
          <Trans id="3WYP3r" /* Tentative */ />
        </option>
        <option value="Warm">
          <Trans id="Wtu1aS" /* Warm */ />
        </option>
      </SelectField>
    </Column>
  );
}
