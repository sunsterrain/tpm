import { Trans } from "@lingui/react";
import "react/jsx-runtime";
import { Column } from "../components/ui/Column.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { NameFieldLabel } from "../components/blocks/NameFieldLabel.jsx";
export function OutputWritingSettingContainerView({
  outputStyle,
  setOutputStyle,
}) {
  return (
    <Column data-element-id="output-writing-setting-container" gapY="1">
      <NameFieldLabel
        data-element-id="output-writing-setting-title"
        label={<Trans id="R2ZXpR" />}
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
              <Trans id="OfhWJH" />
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
        className="leading-normal ps-4 pe-2"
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
      </SelectField>
    </Column>
  );
}
