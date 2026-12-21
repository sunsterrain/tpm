import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  getPromotionEnd,
  getNextWeeklyPromotionDate,
} from "../marketing/PromotionPricingRules.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
export function PromotionView({ className, promotion = null }) {
  let value,
    callback,
    { _: _ } = useLingui(),
    [state, setState] = React.useState(null),
    endsAt = promotion?.endsAt,
    advertisedEndDate = promotion?.advertisedEndDate;
  React.useEffect(() => {
    let interval = () =>
      setState(
        (endsAt
          ? new Date(
              getPromotionEnd({
                endsAt: endsAt,
                advertisedEndDate: advertisedEndDate,
              }),
            )
          : getNextWeeklyPromotionDate()
        ).getTime() - Date.now(),
      );
    interval();
    let setIntervalResult = setInterval(interval, 1e3);
    return () => clearInterval(setIntervalResult);
  }, [endsAt, advertisedEndDate]);
  if (null === state) return null;
  let { days, hours, minutes, seconds } = {
    days: Math.floor((value = Math.max(0, Math.floor(state / 1e3))) / 86400),
    hours: (callback = (value2) => String(value2).padStart(2, "0"))(
      Math.floor((value % 86400) / 3600),
    ),
    minutes: callback(Math.floor((value % 3600) / 60)),
    seconds: callback(value % 60),
  };
  return (
    <div
      className={joinClassNames(
        className,
        "whitespace-nowrap text-pink-600 dark:text-pink-400",
      )}
    >
      <Trans id="NuXUDA" />{" "}
      <Text as="span" weight="semibold" className="tabular-nums">
        {_({
          id: "88vBQO",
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
