import { Translation, Locale } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputFormatSettings({
  outputFormat,
  setOutputFormat
}) {
  return <div data-element-id={"output-format-setting-container"} className={"flex flex-col gap-y-1"}>
      {[<label data-element-id={"output-format-setting-title"} htmlFor={"name"} className={"text-slate-900 dark:text-white text-base font-semibold leading-normal flex items-center justify-start gap-2"}>
          {[<span>{<Translation.O id={"kUi10t"} />}</span>, "" !== outputFormat ? <ReactJsxRuntime.Fragment>
                {[<span className={"bg-orange-500 w-2 h-2 rounded-full inline-block"} />, <button data-element-id={"output-format-setting-reset-button"} onClick={() => {
          setOutputFormat("");
        }} className={"text-blue-500 font-semibold hover:underline text-sm"}>
                    {<Translation.O id={"OfhWJH"} />}
                  </button>]}
              </ReactJsxRuntime.Fragment> : null]}
        </label>, <select data-element-id={"output-format-setting-options"} value={outputFormat} onChange={e => {
      setOutputFormat(e.target.value);
    }} className={"dark:bg-slate-950 focus:outline-blue-600 focus:outline-offset-0 text-slate-900 dark:text-white text-base font-normal leading-normal py-2 ps-4 pe-2 bg-slate-100 rounded-xl border-0"}>
          {[<option value={""}>{<Translation.O id={"ovBPCi"} />}</option>, <option value={Locale.f._({
        id: "2s9w88"
      })}>
              {<Translation.O id={"AzFAXz"} />}
            </option>, <option value={Locale.f._({
        id: "CGYYZ_"
      })}>
              {<Translation.O id={"R1H72g"} />}
            </option>, <option value={Locale.f._({
        id: "iaWE1y"
      })}>
              {<Translation.O id={"VfpfOY"} />}
            </option>, <option value={Locale.f._({
        id: "TqoOrQ"
      })}>
              {<Translation.O id={"0GJN1u"} />}
            </option>, <option value={Locale.f._({
        id: "QdS-ah"
      })}>
              {<Translation.O id={"uh-FNs"} />}
            </option>, <option value={Locale.f._({
        id: "4NCF_2"
      })}>
              {<Translation.O id={"gjpdaf"} />}
            </option>, <option value={Locale.f._({
        id: "aRLf6W"
      })}>
              {<Translation.O id={"dXoieq"} />}
            </option>, <option value={Locale.f._({
        id: "BgxwOT"
      })}>
              {<Translation.O id={"4hJhzz"} />}
            </option>, <option value={Locale.f._({
        id: "uK5lNr"
      })}>
              {<Translation.O id={"_lDBHm"} />}
            </option>, <option value={Locale.f._({
        id: "ZtDtia"
      })}>
              {<Translation.O id={"UBSiBT"} />}
            </option>, <option value={Locale.f._({
        id: "IBOZK1"
      })}>
              {<Translation.O id={"umwQp0"} />}
            </option>, <option value={Locale.f._({
        id: "VYCzS4"
      })}>
              {<Translation.O id={"5k0NLb"} />}
            </option>, <option value={Locale.f._({
        id: "CbfT1F"
      })}>
              {<Translation.O id={"qdyV_M"} />}
            </option>, <option value={Locale.f._({
        id: "0NE_hu"
      })}>
              {<Translation.O id={"2tVhma"} />}
            </option>, <option value={Locale.f._({
        id: "pd07qc"
      })}>
              {<Translation.O id={"T7w4KT"} />}
            </option>, <option value={Locale.f._({
        id: "FLWul7"
      })}>
              {<Translation.O id={"g6Qo8V"} />}
            </option>, <option value={Locale.f._({
        id: "jnWaqI"
      })}>
              {<Translation.O id={"vERlcd"} />}
            </option>, <option value={Locale.f._({
        id: "Q973qV"
      })}>
              {<Translation.O id={"astDB-"} />}
            </option>, <option value={Locale.f._({
        id: "iAYeUy"
      })}>
              {<Translation.O id={"HkrWZH"} />}
            </option>, <option value={Locale.f._({
        id: "sh_MHB"
      })}>
              {<Translation.O id={"Zi7dyz"} />}
            </option>, <option value={Locale.f._({
        id: "9Mjf1u"
      })}>
              {<Translation.O id={"vkJWU0"} />}
            </option>, <option value={Locale.f._({
        id: "DukIlz"
      })}>
              {<Translation.O id={"-WvWWW"} />}
            </option>, <option value={Locale.f._({
        id: "kWCukR"
      })}>
              {<Translation.O id={"uy5i6n"} />}
            </option>, <option value={Locale.f._({
        id: "jvU_at"
      })}>
              {<Translation.O id={"uSFHsO"} />}
            </option>, <option value={Locale.f._({
        id: "FAYtw_"
      })}>
              {<Translation.O id={"rxEvnk"} />}
            </option>, <option value={Locale.f._({
        id: "lHgh9B"
      })}>
              {<Translation.O id={"TsPLF1"} />}
            </option>, <option value={Locale.f._({
        id: "5LhHEt"
      })}>
              {<Translation.O id={"poDAye"} />}
            </option>, <option value={Locale.f._({
        id: "x1WQ8C"
      })}>
              {<Translation.O id={"Kmbi2z"} />}
            </option>, <option value={Locale.f._({
        id: "tko26I"
      })}>
              {<Translation.O id={"qcybNQ"} />}
            </option>, <option value={Locale.f._({
        id: "vcFcLH"
      })}>
              {<Translation.O id={"z2gcLy"} />}
            </option>, <option value={Locale.f._({
        id: "K-YMKx"
      })}>
              {<Translation.O id={"5ACX4z"} />}
            </option>, <option value={Locale.f._({
        id: "5-tfGx"
      })}>
              {<Translation.O id={"FOoDGS"} />}
            </option>, <option value={Locale.f._({
        id: "NVybHC"
      })}>
              {<Translation.O id={"me35xG"} />}
            </option>, <option value={Locale.f._({
        id: "O91zzn"
      })}>
              {<Translation.O id={"RIssSO"} />}
            </option>, <option value={Locale.f._({
        id: "3Bd6y5"
      })}>
              {<Translation.O id={"8BnJo9"} />}
            </option>, <option value={Locale.f._({
        id: "I7V64k"
      })}>
              {<Translation.O id={"Kbwvno"} />}
            </option>, <option value={Locale.f._({
        id: "2BJ8_W"
      })}>
              {<Translation.O id={"lXk_9o"} />}
            </option>, <option value={Locale.f._({
        id: "KQ5YyF"
      })}>
              {<Translation.O id={"Roaswv"} />}
            </option>, <option value={Locale.f._({
        id: "6IjH1R"
      })}>
              {<Translation.O id={"8RB-0b"} />}
            </option>, <option value={Locale.f._({
        id: "M3LgmF"
      })}>
              {<Translation.O id={"z2HsPn"} />}
            </option>]}
        </select>]}
    </div>;
}
