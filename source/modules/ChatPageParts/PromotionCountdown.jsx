import "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  getPromotionEnd,
  getNextWeeklyPromotionDate,
} from "../marketing/PromotionPricingRules.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Text } from "../components/ui/Text.jsx";
export function PromotionCountdown({ className, promotion = null }) {
  let handlePadStart;
  const { _ } = useLingui();
  const [remainingMs, setRemainingMs] = useState(null);
  const endsAt = promotion?.endsAt;
  const advertisedEndDate = promotion?.advertisedEndDate;
  useEffect(() => {
    const interval = () =>
      setRemainingMs(
        (endsAt
          ? new Date(
              getPromotionEnd({
                endsAt,
                advertisedEndDate,
              }),
            )
          : getNextWeeklyPromotionDate()
        ).getTime() - Date.now(),
      );
    interval();
    const intervalID = setInterval(interval, 1e3);
    return () => clearInterval(intervalID);
  }, [endsAt, advertisedEndDate]);
  if (remainingMs === null) return null;
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1e3));
  const { days, hours, minutes, seconds } = {
    days: Math.floor(totalSeconds / 86400),
    hours: (handlePadStart = (amount) => String(amount).padStart(2, "0"))(
      Math.floor((totalSeconds % 86400) / 3600),
    ),
    minutes: handlePadStart(Math.floor((totalSeconds % 3600) / 60)),
    seconds: handlePadStart(totalSeconds % 60),
  };
  return (
    <div
      className={joinClassNames(
        className,
        "whitespace-nowrap text-pink-600 dark:text-pink-400",
      )}
    >
      <Trans id="NuXUDA" /* Ends in */ />{" "}
      <Text weight="semibold" tabular>
        {_({
          id: "88vBQO" /* {days}d {hours}h {minutes}m {seconds}s */,
          values: {
            days,
            hours,
            minutes,
            seconds,
          },
        })}
      </Text>
    </div>
  );
}
