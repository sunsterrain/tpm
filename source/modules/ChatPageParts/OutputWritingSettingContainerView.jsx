import { Translation } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputWritingSettingContainerView({
  outputStyle,
  setOutputStyle
}) {
  return <div data-element-id={"output-writing-setting-container"} className={"flex flex-col gap-y-1"}>
      {[<label data-element-id={"output-writing-setting-title"} htmlFor={"name"} className={"text-slate-900 dark:text-white text-base font-semibold leading-normal flex items-center justify-start gap-2"}>
          {[<span>{<Translation.O id={"R2ZXpR"} />}</span>, "" !== outputStyle ? <ReactJsxRuntime.Fragment>
                {[<span className={"bg-orange-500 w-2 h-2 rounded-full inline-block"} />, <button data-element-id={"output-writing-setting-reset-button"} onClick={() => {
          setOutputStyle("");
        }} className={"text-blue-500 font-semibold hover:underline text-sm"}>
                    {<Translation.O id={"OfhWJH"} />}
                  </button>]}
              </ReactJsxRuntime.Fragment> : null]}
        </label>, <select data-element-id={"output-writing-setting-options"} value={outputStyle} onChange={e => {
      setOutputStyle(e.target.value);
    }} className={"dark:bg-slate-950 focus:outline-blue-600 focus:outline-offset-0 text-slate-900 dark:text-white text-base font-normal leading-normal py-2 ps-4 pe-2 bg-slate-100 rounded-xl border-0"}>
          {[<option value={""}>{<Translation.O id={"ovBPCi"} />}</option>, <option value={"Academic"}>
              {<Translation.O id={"ChasOQ"} />}
            </option>, <option value={"Analytical"}>
              {<Translation.O id={"-Bu_ke"} />}
            </option>, <option value={"Argumentative"}>
              {<Translation.O id={"JeWEj-"} />}
            </option>, <option value={"Conversational"}>
              {<Translation.O id={"hzExWo"} />}
            </option>, <option value={"Creative"}>
              {<Translation.O id={"0xD_Jm"} />}
            </option>, <option value={"Critical"}>
              {<Translation.O id={"J5nbej"} />}
            </option>, <option value={"Descriptive"}>
              {<Translation.O id={"42aQMm"} />}
            </option>, <option value={"Epigrammatic"}>
              {<Translation.O id={"npLws9"} />}
            </option>, <option value={"Epistolary"}>
              {<Translation.O id={"QhCUtA"} />}
            </option>, <option value={"Expository"}>
              {<Translation.O id={"MHwMyE"} />}
            </option>, <option value={"Informative"}>
              {<Translation.O id={"xazJTP"} />}
            </option>, <option value={"Instructive"}>
              {<Translation.O id={"2oyZ_L"} />}
            </option>, <option value={"Journalistic"}>
              {<Translation.O id={"lulNQ0"} />}
            </option>, <option value={"Metaphorical"}>
              {<Translation.O id={"Uo2nri"} />}
            </option>, <option value={"Narrative"}>
              {<Translation.O id={"Sn9236"} />}
            </option>, <option value={"Persuasive"}>
              {<Translation.O id={"jAz6__"} />}
            </option>, <option value={"Poetic"}>{<Translation.O id={"mcGYQP"} />}</option>, <option value={"Satirical"}>
              {<Translation.O id={"4uPDxA"} />}
            </option>, <option value={"Technical"}>
              {<Translation.O id={"wanXT9"} />}
            </option>]}
        </select>]}
    </div>;
}
