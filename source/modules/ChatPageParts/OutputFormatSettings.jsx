import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../components/ui/Column.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { NameFieldLabel } from "../components/blocks/NameFieldLabel.jsx";
export function OutputFormatSettings({ outputFormat, setOutputFormat }) {
  return (
    <Column data-element-id="output-format-setting-container" gapY="1">
      <NameFieldLabel
        data-element-id="output-format-setting-title"
        label={<Trans id="kUi10t" /* Output format */ />}
      >
        {outputFormat !== "" ? (
          <>
            <OrangeDot />
            <LinkButton
              data-element-id="output-format-setting-reset-button"
              onClick={() => {
                setOutputFormat("");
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
        data-element-id="output-format-setting-options"
        value={outputFormat}
        onChange={(event) => {
          setOutputFormat(event.target.value);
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
        <option
          value={i18n._({
            id: "2s9w88" /* Answer as concise as possible */,
          })}
        >
          <Trans id="AzFAXz" /* Concise */ />
        </option>
        <option
          value={i18n._({
            id: "CGYYZ_" /* Think step-by-step */,
          })}
        >
          <Trans id="R1H72g" /* Step-by-step */ />
        </option>
        <option
          value={i18n._({
            id: "iaWE1y" /* Answer in painstakingly detail */,
          })}
        >
          <Trans id="VfpfOY" /* Extreme Detail */ />
        </option>
        <option
          value={i18n._({
            id: "TqoOrQ" /* Explain like I'm five */,
          })}
        >
          <Trans id="0GJN1u" /* ELI5 */ />
        </option>
        <option
          value={i18n._({
            id: "QdS-ah" /* Answer in Essay format */,
          })}
        >
          <Trans id="uh-FNs" /* Essay */ />
        </option>
        <option
          value={i18n._({
            id: "4NCF_2" /* Answer in Report format */,
          })}
        >
          <Trans id="gjpdaf" /* Report */ />
        </option>
        <option
          value={i18n._({
            id: "aRLf6W" /* Answer in Summary format */,
          })}
        >
          <Trans id="dXoieq" /* Summary */ />
        </option>
        <option
          value={i18n._({
            id: "BgxwOT" /* Answer in Table format */,
          })}
        >
          <Trans id="4hJhzz" /* Table */ />
        </option>
        <option
          value={i18n._({
            id: "uK5lNr" /* Answer in FAQ format */,
          })}
        >
          <Trans id="_lDBHm" /* FAQ */ />
        </option>
        <option
          value={i18n._({
            id: "ZtDtia" /* Answer in Listicle format */,
          })}
        >
          <Trans id="UBSiBT" /* Listicle */ />
        </option>
        <option
          value={i18n._({
            id: "IBOZK1" /* Answer in Interview format */,
          })}
        >
          <Trans id="umwQp0" /* Interview */ />
        </option>
        <option
          value={i18n._({
            id: "VYCzS4" /* Answer in Review format */,
          })}
        >
          <Trans id="5k0NLb" /* Review */ />
        </option>
        <option
          value={i18n._({
            id: "CbfT1F" /* Answer in News format */,
          })}
        >
          <Trans id="qdyV_M" /* News */ />
        </option>
        <option
          value={i18n._({
            id: "0NE_hu" /* Answer in Opinion format */,
          })}
        >
          <Trans id="2tVhma" /* Opinion */ />
        </option>
        <option
          value={i18n._({
            id: "pd07qc" /* Answer in Tutorial format */,
          })}
        >
          <Trans id="T7w4KT" /* Tutorial */ />
        </option>
        <option
          value={i18n._({
            id: "FLWul7" /* Answer in Case Study format */,
          })}
        >
          <Trans id="g6Qo8V" /* Case Study */ />
        </option>
        <option
          value={i18n._({
            id: "jnWaqI" /* Answer in Profile format */,
          })}
        >
          <Trans id="vERlcd" /* Profile */ />
        </option>
        <option
          value={i18n._({
            id: "Q973qV" /* Answer in Blog format */,
          })}
        >
          <Trans id="astDB-" /* Blog */ />
        </option>
        <option
          value={i18n._({
            id: "iAYeUy" /* Answer in Poem format */,
          })}
        >
          <Trans id="HkrWZH" /* Poem */ />
        </option>
        <option
          value={i18n._({
            id: "sh_MHB" /* Answer in Script format */,
          })}
        >
          <Trans id="Zi7dyz" /* Script */ />
        </option>
        <option
          value={i18n._({
            id: "9Mjf1u" /* Answer in Whitepaper format */,
          })}
        >
          <Trans id="vkJWU0" /* Whitepaper */ />
        </option>
        <option
          value={i18n._({
            id: "DukIlz" /* Answer in eBook format */,
          })}
        >
          <Trans id="-WvWWW" /* eBook */ />
        </option>
        <option
          value={i18n._({
            id: "kWCukR" /* Answer in Press Release format */,
          })}
        >
          <Trans id="uy5i6n" /* Press Release */ />
        </option>
        <option
          value={i18n._({
            id: "jvU_at" /* Answer in Infographic format */,
          })}
        >
          <Trans id="uSFHsO" /* Infographic */ />
        </option>
        <option
          value={i18n._({
            id: "FAYtw_" /* Answer in Webinar format */,
          })}
        >
          <Trans id="rxEvnk" /* Webinar */ />
        </option>
        <option
          value={i18n._({
            id: "lHgh9B" /* Answer in Podcast Script format */,
          })}
        >
          <Trans id="TsPLF1" /* Podcast Script */ />
        </option>
        <option
          value={i18n._({
            id: "5LhHEt" /* Answer in Email Campaign format */,
          })}
        >
          <Trans id="poDAye" /* Email Campaign */ />
        </option>
        <option
          value={i18n._({
            id: "x1WQ8C" /* Answer in Social Media Post format */,
          })}
        >
          <Trans id="Kmbi2z" /* Social Media Post */ />
        </option>
        <option
          value={i18n._({
            id: "tko26I" /* Answer in Proposal format */,
          })}
        >
          <Trans id="qcybNQ" /* Proposal */ />
        </option>
        <option
          value={i18n._({
            id: "vcFcLH" /* Answer in Brochure format */,
          })}
        >
          <Trans id="z2gcLy" /* Brochure */ />
        </option>
        <option
          value={i18n._({
            id: "K-YMKx" /* Answer in Newsletter format */,
          })}
        >
          <Trans id="5ACX4z" /* Newsletter */ />
        </option>
        <option
          value={i18n._({
            id: "5-tfGx" /* Answer in Presentation format */,
          })}
        >
          <Trans id="FOoDGS" /* Presentation */ />
        </option>
        <option
          value={i18n._({
            id: "NVybHC" /* Answer in Product Description format */,
          })}
        >
          <Trans id="me35xG" /* Product Description */ />
        </option>
        <option
          value={i18n._({
            id: "O91zzn" /* Answer in Research Paper format */,
          })}
        >
          <Trans id="RIssSO" /* Research Paper */ />
        </option>
        <option
          value={i18n._({
            id: "3Bd6y5" /* Answer in Speech format */,
          })}
        >
          <Trans id="8BnJo9" /* Speech */ />
        </option>
        <option
          value={i18n._({
            id: "I7V64k" /* Answer in Memo format */,
          })}
        >
          <Trans id="Kbwvno" /* Memo */ />
        </option>
        <option
          value={i18n._({
            id: "2BJ8_W" /* Answer in Policy Document format */,
          })}
        >
          <Trans id="lXk_9o" /* Policy Document */ />
        </option>
        <option
          value={i18n._({
            id: "KQ5YyF" /* Answer in User Guide format */,
          })}
        >
          <Trans id="Roaswv" /* User Guide */ />
        </option>
        <option
          value={i18n._({
            id: "6IjH1R" /* Answer in Technical Documentation format */,
          })}
        >
          <Trans id="8RB-0b" /* Technical Documentation */ />
        </option>
        <option
          value={i18n._({
            id: "M3LgmF" /* Answer in Q&A format */,
          })}
        >
          <Trans id="z2HsPn" /* Q&A */ />
        </option>
      </SelectField>
    </Column>
  );
}
