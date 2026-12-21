import "react/jsx-runtime";
import { TeamPromotionPanel } from "./marketing/TeamPromotionPanel.jsx";
let TeamsApi;
function Teams({}) {
  return (
    <div className="h-screen overflow-y-auto">
      <TeamPromotionPanel inApp={true} />
    </div>
  );
}
TeamsApi = {
  default: Teams,
};
export { TeamsApi };
