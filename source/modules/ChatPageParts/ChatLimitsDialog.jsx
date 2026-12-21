import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as React from "react";
import { Locale, DialogApi, Translation, LoadingSpinnerApi, UsageLimitUtilitiesSection1 } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ChatLimitsDialog({
  open,
  setOpen,
  modelID,
  characterID,
  pluginUUIDs = []
}) {
  let [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(false),
    [d, c] = (0, React.useState)([]),
    u = pluginUUIDs.length ? pluginUUIDs.join(",") : "",
    m = (0, React.useCallback)(async () => {
      try {
        r(true), o("");
        let uRLSearchParams = new URLSearchParams(Object.entries({
            characterID,
            modelID,
            pluginUUIDs: u
          }).filter(([, e]) => null != e && "" !== e).map(([e, t]) => [e, String(t)])),
          t = await fetch(`/api/hosted-users/applicable-limits?${uRLSearchParams.toString()}`).then(e => e.json());
        c(t?.applicableLimits || []);
      } catch (error) {
        o(Locale.f._({
          id: "fWsBTs"
        }));
      } finally {
        r(false);
      }
    }, [modelID, characterID, u]);
  return (0, React.useEffect)(() => {
    open && m();
  }, [open, m]), <DialogApi.f data-element-id={"chat-limits-dialog"} open={open} setOpen={setOpen} showCloseButton={true}>
        {[<h2 className={"text-center text-xl font-bold"}>
            {<Translation.O id={"6BDqha"} />}
          </h2>, <div className={"space-y-8 mt-4"}>
            {i ? <div className={"flex justify-center"}>{<LoadingSpinner />}</div> : l ? <p className={"text-center text-red-500"}>{l}</p> : 0 === d.length ? <p className={"text-center"}>{<Translation.O id={"_8bJTq"} />}</p> : <div>
                {<ul className={"list-disc space-y-2 px-4 mt-4"}>
                    {d.map((e, t) => e.limitBy === UsageLimitUtilitiesSection1.W.MESSAGES_BY_TIME ? <li key={t}>
                          {[e.entity === UsageLimitUtilitiesSection1.p.PLUGIN ? <ReactJsxRuntime.Fragment>
                                {[<b>
                                    {[e.name, " ", <Translation.O id={"eUZysV"} />]}
                                  </b>, ":", " ", <Translation.O id={"Tr56w4"} values={{
                0: e.quantity
              }} />]}
                              </ReactJsxRuntime.Fragment> : <Translation.O id={"Cwe7mf"} values={{
              0: e.quantity
            }} />, " ", "hour" === e.timeUnit ? <Translation.O id={"6UqxzA"} values={{
              0: e.timeValue
            }} /> : "day" === e.timeUnit ? <Translation.O id={"Betvyb"} values={{
              0: e.timeValue
            }} /> : <Translation.O id={"BRJBtW"} values={{
              0: e.timeValue
            }} />, ",", " ", <b>
                              {<Translation.O id={"2OP12J"} values={{
                0: e.usage,
                1: e.quantity
              }} />}
                            </b>]}
                        </li> : e.limitBy === UsageLimitUtilitiesSection1.W.CHARACTERS_BY_MESSAGE_AND_TIME ? <li key={t}>
                          {[<Translation.O id={"IPXOXm"} values={{
              0: e.quantity
            }} />, " ", "hour" === e.timeUnit ? <Translation.O id={"6UqxzA"} values={{
              0: e.timeValue
            }} /> : "day" === e.timeUnit ? <Translation.O id={"Betvyb"} values={{
              0: e.timeValue
            }} /> : <Translation.O id={"BRJBtW"} values={{
              0: e.timeValue
            }} />, ",", " ", <b>
                              {<Translation.O id={"2OP12J"} values={{
                0: e.usage || 0,
                1: e.quantity
              }} />}
                            </b>]}
                        </li> : e.limitBy === UsageLimitUtilitiesSection1.W.CHARACTERS_BY_MESSAGE ? <li key={t}>
                          {<Translation.O id={"myhHcE"} values={{
              0: e.quantity
            }} />}
                        </li> : e.limitBy === UsageLimitUtilitiesSection1.W.TOKENS_BY_TIME ? <li key={t}>
                          {[<Translation.O id={"5xe2p4"} values={{
              0: e.quantity
            }} />, " ", "hour" === e.timeUnit ? <Translation.O id={"6UqxzA"} values={{
              0: e.timeValue
            }} /> : "day" === e.timeUnit ? <Translation.O id={"Betvyb"} values={{
              0: e.timeValue
            }} /> : <Translation.O id={"BRJBtW"} values={{
              0: e.timeValue
            }} />, ",", " ", <b>
                              {<Translation.O id={"2OP12J"} values={{
                0: e.usage || 0,
                1: e.quantity
              }} />}
                            </b>]}
                        </li> : null)}
                  </ul>}
              </div>}
          </div>]}
      </DialogApi.f>;
}
