import { TeamPromotionPanel } from "../marketing/TeamPromotionPanel.tsx";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.tsx";

function Teams({}: {}) {
  return (
    <ScreenScroller>
      <TeamPromotionPanel inApp={true} />
    </ScreenScroller>
  );
}

export const TeamsApi = {
  default: Teams,
};
