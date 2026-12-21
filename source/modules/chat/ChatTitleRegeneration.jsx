import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatStorageSection12 as ChatStorageSection12Import } from "../ChatStorage.jsx";
import { JoinClassNamesApi as JoinClassNamesApiImport } from "../ui/JoinClassNames.jsx";
let ChatTitleRegenerationApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  LinguiCore = LinguiCoreImport,
  LoadingSpinnerApi = LoadingSpinnerApiImport,
  React = ReactImport,
  ChatStorageSection12 = ChatStorageSection12Import,
  JoinClassNamesApi = JoinClassNamesApiImport;
ChatTitleRegenerationApi = {
  f: function ({
    chatTitle,
    onRegenerateTitleClicked,
    containerClassName
  }) {
    let [c, u] = (0, React.useState)(false),
      g = async () => {
        if (!c && onRegenerateTitleClicked) {
          u(true);
          try {
            await onRegenerateTitleClicked();
          } finally {
            u(false);
          }
        }
      };
    return <div className={(0, JoinClassNames)(containerClassName || "antialiased text-sm font-semibold flex items-center justify-start gap-2")}>
        {[<span className={(0, JoinClassNames)("[unicode-bidi:plaintext]", c ? "opacity-50 animate-pulse" : "")}>
            {chatTitle || <i>{<LinguiReact.O id={"q2-WzE"} />}</i>}
          </span>, <button data-element-id={"chat-header-regenerate-title-button"} aria-label={LinguiCore.f._({
        id: "X6WaFo"
      })} data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
        id: "X6WaFo"
      })} onClick={g} disabled={c} aria-busy={c} className={"disabled:bg-transparent disabled:opacity-50 disabled:cursor-not-allowed p-2 aspect-square rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15 transition-colors flex items-center justify-center gap-1.5"}>
            {c ? <LoadingSpinner className={"w-4 h-4"} /> : <ChatStorageSection12.f className={"w-4 h-4"} />}
          </button>]}
      </div>;
  }
};
export { ChatTitleRegenerationApi };
