import { TeamPromotionPanel } from "../marketing/TeamPromotionPanel.jsx";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.jsx";

function Teams({}) {
  return (
    <ScreenScroller>
      <TeamPromotionPanel inApp={true} />
    </ScreenScroller>
  );
}

export const TeamsApi = {
  default: Teams,
};
