import { reviewRatings } from "./reviewRatingValues.ts";
import { AwardLeaf } from "./AwardLeaf.tsx";
import { StarRating } from "./StarRating.tsx";
import { useLingui, Trans } from "@lingui/react";

import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";

export function ReviewRatings() {
  const { i18n, _: translate } = useLingui();
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-2 gap-y-6">
      {reviewRatings.map((reviewRating) => {
        const { stars } = reviewRating;
        return (
          <div className="flex flex-col items-center gap-2" key={reviewRating.name}>
            <div className="flex items-center justify-center">
              <AwardLeaf />
              <div className="text-slate-900 dark:text-white text-center w-[106px]">
                <p className="whitespace-nowrap text-[11px] font-semibold">
                  {i18n._(reviewRating.title)}
                </p>
                <p className="text-sm font-semibold">
                  <Trans
                    id="{0} stars"
                    values={{
                      0: reviewRating.stars,
                    }}
                  />
                </p>
              </div>
              <AwardLeaf mirrored={true} />
            </div>
            <div className="flex items-center gap-1.5">
              <SpriteImage
                className="block h-5 w-5 shrink-0 object-contain"
                src={reviewRating.logo}
                alt={reviewRating.name}
              />
              {reviewRating.starsImage ? (
                <img
                  src={reviewRating.starsImage}
                  alt={translate("{stars} out of 5", {
                    stars,
                  })}
                  className="shrink-0 h-4 w-auto"
                />
              ) : (
                <StarRating rating={reviewRating.stars} className={reviewRating.starColor} />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
