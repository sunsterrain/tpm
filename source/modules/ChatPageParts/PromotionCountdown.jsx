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
  const [state, setState] = useState(null);
  const endsAt = promotion?.endsAt;
  const advertisedEndDate = promotion?.advertisedEndDate;
  useEffect(() => {
    const interval = () =>
      setState(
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
    const setIntervalResult = setInterval(interval, 1e3);
    return () => clearInterval(setIntervalResult);
  }, [endsAt, advertisedEndDate]);
  if (state === null) return null;
  const value = Math.max(0, Math.floor(state / 1e3));
  const { days, hours, minutes, seconds } = {
    days: Math.floor(value / 86400),
    hours: (handlePadStart = (value2) => String(value2).padStart(2, "0"))(
      Math.floor((value % 86400) / 3600),
    ),
    minutes: handlePadStart(Math.floor((value % 3600) / 60)),
    seconds: handlePadStart(value % 60),
  };
  return (
    <div
      className={joinClassNames(
        className,
        "whitespace-nowrap text-pink-600 dark:text-pink-400",
      )}
    >
      <Trans id="NuXUDA" /* Ends in */ />{" "}
      <Text weight="semibold" className="tabular-nums">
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
