import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
export function OutputFormatSettings({ outputFormat, setOutputFormat }) {
  return (
    <Stack
      data-element-id="output-format-setting-container"
      layout="column"
      className="gap-y-1"
    >
      <FieldLabel
        data-element-id="output-format-setting-title"
        htmlFor="name"
        tone="strong"
        scale="base"
        weight="semibold"
        layout="rowStart"
        gap="2"
        leading="normal"
      >
        <span>
          <Trans id="kUi10t" />
        </span>
        {"" !== outputFormat ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <Button
              data-element-id="output-format-setting-reset-button"
              onClick={() => {
                setOutputFormat("");
              }}
              variant="link"
              weight="semibold"
              scale="sm"
            >
              <Trans id="OfhWJH" />
            </Button>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </FieldLabel>
      <Field
        as="select"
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
        className="leading-normal ps-4 pe-2"
      >
        <option value={""}>
          <Trans id="ovBPCi" />
        </option>
        <option
          value={i18n._({
            id: "2s9w88",
          })}
        >
          <Trans id="AzFAXz" />
        </option>
        <option
          value={i18n._({
            id: "CGYYZ_",
          })}
        >
          <Trans id="R1H72g" />
        </option>
        <option
          value={i18n._({
            id: "iaWE1y",
          })}
        >
          <Trans id="VfpfOY" />
        </option>
        <option
          value={i18n._({
            id: "TqoOrQ",
          })}
        >
          <Trans id="0GJN1u" />
        </option>
        <option
          value={i18n._({
            id: "QdS-ah",
          })}
        >
          <Trans id="uh-FNs" />
        </option>
        <option
          value={i18n._({
            id: "4NCF_2",
          })}
        >
          <Trans id="gjpdaf" />
        </option>
        <option
          value={i18n._({
            id: "aRLf6W",
          })}
        >
          <Trans id="dXoieq" />
        </option>
        <option
          value={i18n._({
            id: "BgxwOT",
          })}
        >
          <Trans id="4hJhzz" />
        </option>
        <option
          value={i18n._({
            id: "uK5lNr",
          })}
        >
          <Trans id="_lDBHm" />
        </option>
        <option
          value={i18n._({
            id: "ZtDtia",
          })}
        >
          <Trans id="UBSiBT" />
        </option>
        <option
          value={i18n._({
            id: "IBOZK1",
          })}
        >
          <Trans id="umwQp0" />
        </option>
        <option
          value={i18n._({
            id: "VYCzS4",
          })}
        >
          <Trans id="5k0NLb" />
        </option>
        <option
          value={i18n._({
            id: "CbfT1F",
          })}
        >
          <Trans id="qdyV_M" />
        </option>
        <option
          value={i18n._({
            id: "0NE_hu",
          })}
        >
          <Trans id="2tVhma" />
        </option>
        <option
          value={i18n._({
            id: "pd07qc",
          })}
        >
          <Trans id="T7w4KT" />
        </option>
        <option
          value={i18n._({
            id: "FLWul7",
          })}
        >
          <Trans id="g6Qo8V" />
        </option>
        <option
          value={i18n._({
            id: "jnWaqI",
          })}
        >
          <Trans id="vERlcd" />
        </option>
        <option
          value={i18n._({
            id: "Q973qV",
          })}
        >
          <Trans id="astDB-" />
        </option>
        <option
          value={i18n._({
            id: "iAYeUy",
          })}
        >
          <Trans id="HkrWZH" />
        </option>
        <option
          value={i18n._({
            id: "sh_MHB",
          })}
        >
          <Trans id="Zi7dyz" />
        </option>
        <option
          value={i18n._({
            id: "9Mjf1u",
          })}
        >
          <Trans id="vkJWU0" />
        </option>
        <option
          value={i18n._({
            id: "DukIlz",
          })}
        >
          <Trans id="-WvWWW" />
        </option>
        <option
          value={i18n._({
            id: "kWCukR",
          })}
        >
          <Trans id="uy5i6n" />
        </option>
        <option
          value={i18n._({
            id: "jvU_at",
          })}
        >
          <Trans id="uSFHsO" />
        </option>
        <option
          value={i18n._({
            id: "FAYtw_",
          })}
        >
          <Trans id="rxEvnk" />
        </option>
        <option
          value={i18n._({
            id: "lHgh9B",
          })}
        >
          <Trans id="TsPLF1" />
        </option>
        <option
          value={i18n._({
            id: "5LhHEt",
          })}
        >
          <Trans id="poDAye" />
        </option>
        <option
          value={i18n._({
            id: "x1WQ8C",
          })}
        >
          <Trans id="Kmbi2z" />
        </option>
        <option
          value={i18n._({
            id: "tko26I",
          })}
        >
          <Trans id="qcybNQ" />
        </option>
        <option
          value={i18n._({
            id: "vcFcLH",
          })}
        >
          <Trans id="z2gcLy" />
        </option>
        <option
          value={i18n._({
            id: "K-YMKx",
          })}
        >
          <Trans id="5ACX4z" />
        </option>
        <option
          value={i18n._({
            id: "5-tfGx",
          })}
        >
          <Trans id="FOoDGS" />
        </option>
        <option
          value={i18n._({
            id: "NVybHC",
          })}
        >
          <Trans id="me35xG" />
        </option>
        <option
          value={i18n._({
            id: "O91zzn",
          })}
        >
          <Trans id="RIssSO" />
        </option>
        <option
          value={i18n._({
            id: "3Bd6y5",
          })}
        >
          <Trans id="8BnJo9" />
        </option>
        <option
          value={i18n._({
            id: "I7V64k",
          })}
        >
          <Trans id="Kbwvno" />
        </option>
        <option
          value={i18n._({
            id: "2BJ8_W",
          })}
        >
          <Trans id="lXk_9o" />
        </option>
        <option
          value={i18n._({
            id: "KQ5YyF",
          })}
        >
          <Trans id="Roaswv" />
        </option>
        <option
          value={i18n._({
            id: "6IjH1R",
          })}
        >
          <Trans id="8RB-0b" />
        </option>
        <option
          value={i18n._({
            id: "M3LgmF",
          })}
        >
          <Trans id="z2HsPn" />
        </option>
      </Field>
    </Stack>
  );
}
