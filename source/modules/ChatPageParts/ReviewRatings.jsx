import { reviewRatings, MirroredView, RatingView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ReviewRatings() {
  let { i18n, _: _ } = useLingui();
  return (
    <div className="grid grid-cols-2 gap-y-6 gap-x-2 sm:grid-cols-4">
      {reviewRatings.map((reviewRating) => {
        let { stars } = reviewRating;
        return (
          <Stack layout="column" align="center" gap="2" key={reviewRating.name}>
            <Stack layout="row" align="center" justify="center">
              <MirroredView />
              <div className="w-[106px] text-center text-slate-900 dark:text-white">
                <Text as="p" weight="semibold" nowrap className="text-[11px]">
                  {i18n._(reviewRating.title)}
                </Text>
                <Text as="p" scale="sm" weight="semibold">
                  <Trans
                    id="mWJ-EL"
                    values={{
                      0: reviewRating.stars,
                    }}
                  />
                </Text>
              </div>
              <MirroredView mirrored={!0} />
            </Stack>
            <Stack layout="row" align="center" className="gap-1.5">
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
            </Stack>
          </Stack>
        );
      })}
    </div>
  );
}
