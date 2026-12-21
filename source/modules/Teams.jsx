import "react/jsx-runtime";
import { TeamPromotionPanel_f } from "./marketing/TeamPromotionPanel.jsx";
let TeamsApi;
function Teams({}) {
  return <div className={"h-screen overflow-y-auto"}>{<TeamPromotionPanel_f inApp={true} />}</div>;
}
TeamsApi = {
  default: Teams
};
export { TeamsApi };
