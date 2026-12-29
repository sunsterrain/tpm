import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { getPromotionEnd, getNextWeeklyPromotionDate } from "./PromotionPricingRules.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";

const padTwoDigits = (amount: number) => String(amount).padStart(2, "0");

export function PromotionCountdown({
  className,
  promotion = null,
}: {
  className: string | undefined;
  promotion?: any;
}) {
  const { _ } = useLingui();
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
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
    const intervalID = setInterval(interval, 1000);
    return () => clearInterval(intervalID);
  }, [endsAt, advertisedEndDate]);
  if (remainingMs === null) return null;
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = padTwoDigits(Math.floor((totalSeconds % 86400) / 3600));
  const minutes = padTwoDigits(Math.floor((totalSeconds % 3600) / 60));
  const seconds = padTwoDigits(totalSeconds % 60);
  return (
    <div
      className={joinClassNames(className, "whitespace-nowrap text-pink-600 dark:text-pink-400")}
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
