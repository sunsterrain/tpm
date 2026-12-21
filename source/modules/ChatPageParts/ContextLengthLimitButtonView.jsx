import * as React from "react";
import { Translation, DialogApi } from "../ChatPage.jsx";
export function ContextLengthLimitButtonView({
  skippedMessagesCount,
  model
}) {
  let [s, a] = (0, React.useState)(false);
  return <div className={"px-4 text-end mt-6"}>
      {[<button data-element-id={"context-length-limit-button"} onClick={() => a(true)} className={"text-gray-500 text-xs italic text-end hover:underline"}>
          {<Translation.O id={"OI8spO"} />}
        </button>, <DialogApi.f data-element-id={"context-length-limit-dialog"} open={s} setOpen={a}>
          {[<div className={"text-xl font-bold text-center mb-4"}>
              {["🧠 ", <Translation.O id={"HQF-Mf"} />]}
            </div>, <div className={"space-y-2"}>
              {[<div>
                  {<Translation.O id={"sTxGM6"} values={{
            model
          }} components={{
            0: <b />
          }} />}
                </div>, <div>{<Translation.O id={"G4U6ac"} />}</div>, <div>
                  {<b>
                      {<Translation.O id={"BmbkK_"} values={{
              skippedMessagesCount
            }} />}
                    </b>}
                </div>]}
            </div>]}
        </DialogApi.f>]}
    </div>;
}
