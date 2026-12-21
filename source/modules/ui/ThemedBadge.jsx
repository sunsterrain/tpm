import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let ThemedBadgeApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
ThemedBadgeApi = {
  f: function ({
    children,
    className,
    theme = "default-dark"
  }) {
    return <span className={(0, ChatUtilitiesApi.joinClassNames)({
      "default-dark": "bg-slate-800 text-white",
      "default-light": "text-slate-900 bg-slate-900/10 dark:text-white dark:bg-white/10",
      blue: "bg-blue-100 text-blue-600"
    }[theme], "transition-colors text-xs flex items-center antialiased font-semibold px-2 py-1 rounded-full w-fit", className)}>
        {children}
      </span>;
  }
};
export { ThemedBadgeApi };
export const ThemedBadge = ThemedBadgeApi.f;
