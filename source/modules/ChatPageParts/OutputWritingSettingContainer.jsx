import { Trans } from "@lingui/react";
import { Column } from "../components/ui/Column.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { NameFieldLabel } from "../components/blocks/NameFieldLabel.jsx";
export function OutputWritingSettingContainer({ outputStyle, setOutputStyle }) {
  return (
    <Column data-element-id="output-writing-setting-container" gapY="1">
      <NameFieldLabel
        data-element-id="output-writing-setting-title"
        label={<Trans id="R2ZXpR" /* Writing Style */ />}
      >
        {outputStyle !== "" ? (
          <>
            <OrangeDot />
            <LinkButton
              data-element-id="output-writing-setting-reset-button"
              onClick={() => {
                setOutputStyle("");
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
        data-element-id="output-writing-setting-options"
        value={outputStyle}
        onChange={(event) => {
          setOutputStyle(event.target.value);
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
        <option value="Academic">
          <Trans id="ChasOQ" /* Academic */ />
        </option>
        <option value="Analytical">
          <Trans id="-Bu_ke" /* Analytical */ />
        </option>
        <option value="Argumentative">
          <Trans id="JeWEj-" /* Argumentative */ />
        </option>
        <option value="Conversational">
          <Trans id="hzExWo" /* Conversational */ />
        </option>
        <option value="Creative">
          <Trans id="0xD_Jm" /* Creative */ />
        </option>
        <option value="Critical">
          <Trans id="J5nbej" /* Critical */ />
        </option>
        <option value="Descriptive">
          <Trans id="42aQMm" /* Descriptive */ />
        </option>
        <option value="Epigrammatic">
          <Trans id="npLws9" /* Epigrammatic */ />
        </option>
        <option value="Epistolary">
          <Trans id="QhCUtA" /* Epistolary */ />
        </option>
        <option value="Expository">
          <Trans id="MHwMyE" /* Expository */ />
        </option>
        <option value="Informative">
          <Trans id="xazJTP" /* Informative */ />
        </option>
        <option value="Instructive">
          <Trans id="2oyZ_L" /* Instructive */ />
        </option>
        <option value="Journalistic">
          <Trans id="lulNQ0" /* Journalistic */ />
        </option>
        <option value="Metaphorical">
          <Trans id="Uo2nri" /* Metaphorical */ />
        </option>
        <option value="Narrative">
          <Trans id="Sn9236" /* Narrative */ />
        </option>
        <option value="Persuasive">
          <Trans id="jAz6__" /* Persuasive */ />
        </option>
        <option value="Poetic">
          <Trans id="mcGYQP" /* Poetic */ />
        </option>
        <option value="Satirical">
          <Trans id="4uPDxA" /* Satirical */ />
        </option>
        <option value="Technical">
          <Trans id="wanXT9" /* Technical */ />
        </option>
      </SelectField>
    </Column>
  );
}
