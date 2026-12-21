import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  getPromotionEnd,
  getNextWeeklyPromotionDate,
} from "../marketing/PromotionPricingRules.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function PromotionView({ className, promotion = null }) {
  let s,
    a,
    { _: n } = useLingui(),
    [i, r] = React.useState(null),
    l = promotion?.endsAt,
    o = promotion?.advertisedEndDate;
  React.useEffect(() => {
    let e = () =>
      r(
        (l
          ? new Date(
              getPromotionEnd({
                endsAt: l,
                advertisedEndDate: o,
              }),
            )
          : getNextWeeklyPromotionDate()
        ).getTime() - Date.now(),
      );
    e();
    let t = setInterval(e, 1e3);
    return () => clearInterval(t);
  }, [l, o]);
  if (null === i) return null;
  let { days, hours, minutes, seconds } = {
    days: Math.floor((s = Math.max(0, Math.floor(i / 1e3))) / 86400),
    hours: (a = (e) => String(e).padStart(2, "0"))(
      Math.floor((s % 86400) / 3600),
    ),
    minutes: a(Math.floor((s % 3600) / 60)),
    seconds: a(s % 60),
  };
  return (
    <div
      className={joinClassNames(
        className,
        "whitespace-nowrap text-pink-600 dark:text-pink-400",
      )}
    >
      <Trans id="NuXUDA" />{" "}
      <span className="font-semibold tabular-nums">
        {n({
          id: "88vBQO",
          values: {
            days,
            hours,
            minutes,
            seconds,
          },
        })}
      </span>
    </div>
  );
}
