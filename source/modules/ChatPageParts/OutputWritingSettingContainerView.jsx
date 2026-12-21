import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Column1Y } from "../components/layout/Column.jsx";
import { OutputWritingSettingTitle } from "../components/forms/OutputWritingSettingTitle.jsx";
import { OrangeDot } from "../components/surfaces/Dots.jsx";
import { LinkButtonSmall } from "../components/buttons/TextButtons.jsx";
import { RoundedSelect } from "../components/forms/Selects.jsx";
export function OutputWritingSettingContainerView({
  outputStyle,
  setOutputStyle,
}) {
  return (
    <Column1Y data-element-id="output-writing-setting-container">
      <OutputWritingSettingTitle htmlFor="name">
        <span>
          <Trans id="R2ZXpR" />
        </span>
        {"" !== outputStyle ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <LinkButtonSmall
              data-element-id="output-writing-setting-reset-button"
              onClick={() => {
                setOutputStyle("");
              }}
            >
              <Trans id="OfhWJH" />
            </LinkButtonSmall>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </OutputWritingSettingTitle>
      <RoundedSelect
        data-element-id="output-writing-setting-options"
        value={outputStyle}
        onChange={(event) => {
          setOutputStyle(event.target.value);
        }}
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
      </RoundedSelect>
    </Column1Y>
  );
}
