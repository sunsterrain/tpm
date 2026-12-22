import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButtonSmall } from "../components/common/LinkButtonSmall.jsx";
import { RoundedSelect } from "../components/common/RoundedSelect.jsx";
export function OutputWritingSettingContainerView({
  outputStyle,
  setOutputStyle,
}) {
  return (
    <Stack
      data-element-id="output-writing-setting-container"
      layout="column"
      gapY="1"
    >
      <FieldLabel
        data-element-id="output-writing-setting-title"
        htmlFor="name"
        className="text-slate-900 dark:text-white"
        scale="base"
        weight="semibold"
        leading="normal"
        layout="rowStart"
        gap="2"
      >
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
      </FieldLabel>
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
    </Stack>
  );
}
