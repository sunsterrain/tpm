import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  N: HeadlessuiReactPackage["Dialog"],
  A: HeadlessuiReactPackage["DialogBackdrop"],
  X: HeadlessuiReactPackage["DialogPanel"],
  F: HeadlessuiReactPackage["DialogTitle"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let DialogSectionHeadingApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  HeadlessuiReact = HeadlessuiReactImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
DialogSectionHeadingApi = {
  f: function ({
    inDialog,
    className,
    children
  }) {
    return inDialog ? <HeadlessuiReact.F as={"h2"} className={(0, ChatUtilitiesApi.joinClassNames)("text-xl font-semibold text-slate-900 dark:text-white", className)}>
        {children}
      </HeadlessuiReact.F> : <h4 data-step-heading={true} tabIndex={-1} className={(0, ChatUtilitiesApi.joinClassNames)("text-base font-semibold text-slate-900 outline-none dark:text-white", className)}>
        {children}
      </h4>;
  }
};
export { DialogSectionHeadingApi };
export const DialogSectionHeading = DialogSectionHeadingApi.f;
