import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useExtensionURLs, LinguiReact, LinguiCore, LoadingSpinnerApi, ConfirmationButtonApi } from "../SettingsPanel.jsx";
import * as React from "react";
export function SettingsExtensionsLearnMoreLinkView() {
  let [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
    [i, n] = (0, React.useState)(""),
    [r, d] = (0, React.useState)(""),
    [o, c] = (0, React.useState)(false),
    [u, x] = (0, React.useState)(false);
  return <div className={""}>
      {[<div className={"text-xs"}>
          {[<LinguiReact.O id={"K8lalb"} />, <a data-element-id={"settings-extensions-learn-more-link"} href={"https://docs.typingmind.com/typingmind-extensions"} className={"text-blue-500 font-semibold text-blue-500 text-xs hover:underline ms-1"} target={"_blank"} rel={"noreferrer noopener"}>
              {<LinguiReact.O id={"8RknI_"} />}
            </a>]}
        </div>, <div className={"text-xs text-orange-500"}>
          {<LinguiReact.O id={"2T68PV"} />}
        </div>, <div className={"flex items-stretch justify-center gap-2 my-2"}>
          {[<input data-element-id={"settings-extensions-url-input"} type={"text"} value={i} onChange={e => n(e.target.value)} placeholder={LinguiCore.f._({
        id: "rcyeIO"
      })} className={"w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700  disabled:text-gray-500 w-full"} />, <button data-element-id={"settings-extensions-install-button"} onClick={function () {
        let t;
        "" === i.trim() ? d(LinguiCore.f._({
          id: "9Rz3G_"
        })) : extensionURLs.includes(i) ? d(LinguiCore.f._({
          id: "Mwh_zr"
        })) : (c(true), (t = document.createElement("script")).setAttribute("type", "text/javascript"), t.src = i, t.onload = () => {
          setExtensionURLs([...extensionURLs, i]), x(true), n(""), c(false), d(""), document.head.removeChild(t), t.onload = () => {};
        }, t.onerror = e => {
          console.error(`Failed to load extension: ${i}`), d(LinguiCore.f._({
            id: "0aIV5B",
            values: {
              url: i
            }
          })), c(false), document.head.removeChild(t), t.onerror = () => {};
        }, document.head.appendChild(t));
      }} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} disabled={o}>
              {[o ? <LoadingSpinner /> : null, <span>{<LinguiReact.O id={"TKQ7K-"} />}</span>]}
            </button>]}
        </div>, u ? <div className={"text-xs text-orange-500"}>
            {[<LinguiReact.O id={"ZbQrfp"} />, " ", <button data-element-id={"settings-extensions-restart-button"} className={"text-blue-500 hover:underline font-semibold text-xs"} onClick={() => {
        window.location.reload();
      }}>
                {<LinguiReact.O id={"u6QeR6"} />}
              </button>]}
          </div> : null, r && <p className={"text-red-500 text-xs mt-2"}>{r}</p>, <div className={"my-2"}>
          {extensionURLs.map((a, i) => <div data-element-id={"settings-extensions-item"} data-element-key={a} className={"mt-1 w-full p-2 bg-gray-100 dark:bg-zinc-800 rounded-md flex items-center justify-center gap-2"} key={a}>
              {[<div className={"w-full break-all"}>{a}</div>, <ConfirmationButton data-element-id={"settings-extensions-uninstall-button"} onConfirmed={() => {
          setExtensionURLs(extensionURLs.filter(e => e !== a)), x(true);
        }} className={"text-red-500 font-semibold hover:underline"}>
                  {<LinguiReact.O id={"fo0VXg"} />}
                </ConfirmationButton>]}
            </div>)}
        </div>]}
    </div>;
}
