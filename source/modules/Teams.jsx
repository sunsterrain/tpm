import "react/jsx-runtime";
import { TeamPromotionPanel } from "./marketing/TeamPromotionPanel.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
let TeamsApi;
function Teams({}) {
  return (
    <ScreenScroller>
      <TeamPromotionPanel inApp={true} />
    </ScreenScroller>
  );
}
TeamsApi = {
  default: Teams,
};
export { TeamsApi };
