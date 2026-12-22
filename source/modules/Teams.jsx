import { TeamPromotionPanel } from "./marketing/TeamPromotionPanel.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
function Teams({}) {
  return (
    <ScreenScroller>
      <TeamPromotionPanel inApp={true} />
    </ScreenScroller>
  );
}
const TeamsApi = {
  default: Teams,
};
export { TeamsApi };
