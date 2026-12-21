import { reviewRatings, MirroredView, RatingView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { RowCentered } from "../components/layout/Row.jsx";
export function ReviewRatings() {
  let { i18n, _: _ } = useLingui();
  return (
    <div className="grid grid-cols-2 gap-y-6 gap-x-2 sm:grid-cols-4">
      {reviewRatings.map((reviewRating) => {
        let { stars } = reviewRating;
        return (
          <div
            className="flex flex-col items-center gap-2"
            key={reviewRating.name}
          >
            <RowCentered>
              <MirroredView />
              <div className="w-[106px] text-center text-slate-900 dark:text-white">
                <p className="whitespace-nowrap text-[11px] font-semibold">
                  {i18n._(reviewRating.title)}
                </p>
                <p className="text-sm font-semibold">
                  <Trans
                    id="mWJ-EL"
                    values={{
                      0: reviewRating.stars,
                    }}
                  />
                </p>
              </div>
              <MirroredView mirrored={!0} />
            </RowCentered>
            <div className="flex items-center gap-1.5">
              <SpriteImage
                src={reviewRating.logo}
                alt={reviewRating.name}
                className="block h-5 w-5 shrink-0 object-contain"
              />
              {reviewRating.starsImage ? (
                <img
                  src={reviewRating.starsImage}
                  alt={_({
                    id: "AE6I7t",
                    values: {
                      stars,
                    },
                  })}
                  className="h-4 w-auto shrink-0"
                />
              ) : (
                <RatingView
                  rating={reviewRating.stars}
                  className={reviewRating.starColor}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
