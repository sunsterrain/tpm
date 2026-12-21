import { Translation } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OutputToneSettingContainerView({
  outputTone,
  setOutputTone
}) {
  return <div data-element-id={"output-tone-setting-container"} className={"flex flex-col gap-y-1"}>
      {[<label data-element-id={"output-tone-setting-title"} htmlFor={"name"} className={"text-slate-900 dark:text-white text-base font-semibold leading-normal flex items-center justify-start gap-2"}>
          {[<span>{<Translation.O id={"uAQyzk"} />}</span>, "" !== outputTone ? <ReactJsxRuntime.Fragment>
                {[<span className={"bg-orange-500 w-2 h-2 rounded-full inline-block"} />, <button data-element-id={"output-tone-setting-reset-button"} onClick={() => {
          setOutputTone("");
        }} className={"text-blue-500 font-semibold hover:underline text-sm"}>
                    {<Translation.O id={"OfhWJH"} />}
                  </button>]}
              </ReactJsxRuntime.Fragment> : null]}
        </label>, <select data-element-id={"output-tone-setting-options"} value={outputTone} onChange={e => {
      setOutputTone(e.target.value);
    }} className={"dark:bg-slate-950 focus:outline-blue-600 focus:outline-offset-0 text-slate-900 dark:text-white text-base font-normal leading-normal py-2 ps-4 pe-2 bg-slate-100 rounded-xl border-0"}>
          {[<option value={""}>{<Translation.O id={"ovBPCi"} />}</option>, <option value={"Authoritative"}>
              {<Translation.O id={"M9-N8T"} />}
            </option>, <option value={"Clinical"}>
              {<Translation.O id={"7Zfhs6"} />}
            </option>, <option value={"Cold"}>{<Translation.O id={"56QffO"} />}</option>, <option value={"Confident"}>
              {<Translation.O id={"zNPkaU"} />}
            </option>, <option value={"Cynical"}>
              {<Translation.O id={"6eagIY"} />}
            </option>, <option value={"Emotional"}>
              {<Translation.O id={"xCCCRp"} />}
            </option>, <option value={"Empathetic"}>
              {<Translation.O id={"rzMql_"} />}
            </option>, <option value={"Formal"}>{<Translation.O id={"BbNHZY"} />}</option>, <option value={"Friendly"}>
              {<Translation.O id={"Gq7H1m"} />}
            </option>, <option value={"Humorous"}>
              {<Translation.O id={"4Nl9R0"} />}
            </option>, <option value={"Informal"}>
              {<Translation.O id={"n668ni"} />}
            </option>, <option value={"Ironic"}>{<Translation.O id={"127v3Z"} />}</option>, <option value={"Optimistic"}>
              {<Translation.O id={"rnF-lT"} />}
            </option>, <option value={"Pessimistic"}>
              {<Translation.O id={"Dc1wVa"} />}
            </option>, <option value={"Playful"}>
              {<Translation.O id={"jzYyPY"} />}
            </option>, <option value={"Sarcastic"}>
              {<Translation.O id={"K6tmBZ"} />}
            </option>, <option value={"Serious"}>
              {<Translation.O id={"OI539Y"} />}
            </option>, <option value={"Sympathetic"}>
              {<Translation.O id={"XerTC6"} />}
            </option>, <option value={"Tentative"}>
              {<Translation.O id={"3WYP3r"} />}
            </option>, <option value={"Warm"}>{<Translation.O id={"Wtu1aS"} />}</option>]}
        </select>]}
    </div>;
}
