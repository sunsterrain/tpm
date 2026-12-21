import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  u: HeadlessuiReactPackage["Description"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  Q: HeadlessuiReactPackage2["Label"]
};
import * as HeadlessuiReactPackage3 from "@headlessui/react";
const HeadlessuiReactImport3 = {
  J: HeadlessuiReactPackage3["Radio"],
  x: HeadlessuiReactPackage3["RadioGroup"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { DialogSectionHeadingApi as DialogSectionHeadingApiImport } from "../ui/DialogSectionHeading.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let MfaMethodChooserApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  HeadlessuiReact = HeadlessuiReactImport,
  HeadlessuiReact2 = HeadlessuiReactImport2,
  HeadlessuiReact3 = HeadlessuiReactImport3,
  LinguiReact = LinguiReactImport,
  DialogSectionHeadingApi = DialogSectionHeadingApiImport,
  React = ReactImport,
  ThemedButtonApi = ThemedButtonApiImport,
  AccountFormStylesApi = AccountFormStylesApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
MfaMethodChooserApi = {
  f: function ({
    passkeyDomain,
    onChoose,
    onCancel,
    cancelLabel,
    inDialog = false
  }) {
    let [f, p] = (0, React.useState)("passkey"),
      b = [{
        id: "passkey",
        title: <LinguiReact.O id={"FGSN4s"} />,
        description: <LinguiReact.O id={"vuhXpP"} values={{
          passkeyDomain
        }} />
      }, {
        id: "totp",
        title: <LinguiReact.O id={"H7qgYQ"} />,
        description: <LinguiReact.O id={"AEDEcv"} />
      }];
    return <div data-element-id={"mfa-method-chooser"} className={"flex flex-col"}>
        {[<div className={"space-y-0.5 mb-4"}>
            {[<DialogSectionHeading inDialog={inDialog}>{<LinguiReact.O id={"T65b7l"} />}</DialogSectionHeading>, <p className={AccountFormStylesApi.k}>{<LinguiReact.O id={"z-X1I-"} />}</p>]}
          </div>, <HeadlessuiReact3.x data-element-id={"mfa-method-options"} value={f} onChange={p} className={"flex flex-col gap-2"}>
            {b.map(e => <HeadlessuiReact3.J value={e.id} data-element-id={"mfa-method-option"} data-element-key={e.id} className={({
          checked,
          focus
        }) => (0, ChatUtilitiesApi.joinClassNames)("flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm outline-none", checked ? "border-blue-600 ring-2 ring-blue-600 dark:border-blue-500 dark:ring-blue-500" : "border-slate-200 dark:border-white/10", focus ? "ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900" : "")} key={e.id}>
                {({
            checked
          }) => <ReactJsxRuntime.Fragment>
                    {[<span aria-hidden={"true"} className={(0, ChatUtilitiesApi.joinClassNames)("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border", checked ? "border-blue-600 bg-blue-600" : "border-slate-400 bg-slate-100 dark:border-slate-600 dark:bg-white/10")}>
                        {checked ? <span className={"h-2 w-2 rounded-full bg-white"} /> : null}
                      </span>, <span className={"min-w-0 flex-1"}>
                        {[<HeadlessuiReact2.Q as={"span"} className={"block cursor-pointer font-medium text-slate-900 dark:text-white"}>
                            {e.title}
                          </HeadlessuiReact2.Q>, <HeadlessuiReact.u as={"span"} className={"block break-words text-slate-600 dark:text-slate-400"}>
                            {e.description}
                          </HeadlessuiReact.u>]}
                      </span>]}
                  </ReactJsxRuntime.Fragment>}
              </HeadlessuiReact3.J>)}
          </HeadlessuiReact3.x>, <div className={"mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"}>
            {[<ThemedButton data-element-id={"mfa-method-cancel-button"} theme={"light-slate"} onClick={onCancel}>
                {cancelLabel || <LinguiReact.O id={"dEgA5A"} />}
              </ThemedButton>, <ThemedButton data-element-id={"mfa-method-continue-button"} onClick={() => onChoose(f)}>
                {<LinguiReact.O id={"xGVfLh"} />}
              </ThemedButton>]}
          </div>]}
      </div>;
  }
};
export { MfaMethodChooserApi };
