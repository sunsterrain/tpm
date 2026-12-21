import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { TeamPromotionPanelApi as TeamPromotionPanelApiImport } from "./marketing/TeamPromotionPanel.jsx";
let TeamsApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  TeamPromotionPanelApi = TeamPromotionPanelApiImport;
TeamsApi = {
  default: function ({}) {
    return <div className={"h-screen overflow-y-auto"}>{<TeamPromotionPanelApi.f inApp={true} />}</div>;
  }
};
export { TeamsApi };
