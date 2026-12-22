import { reviewRatings, MirroredView, RatingView } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ReviewRatings() {
  let { i18n, _: _ } = useLingui();
  return (
    <ResponsiveGrid
      columns={{
        base: 2,
        sm: 4,
      }}
      gapX={2}
      gapY={6}
    >
      {reviewRatings.map((reviewRating) => {
        let { stars } = reviewRating;
        return (
          <Stack layout="column" align="center" gap="2" key={reviewRating.name}>
            <Stack layout="row" align="center" justify="center">
              <MirroredView />
              <div className="w-[106px] text-center text-slate-900 dark:text-white">
                <Text as="p" nowrap className="text-[11px]" weight="semibold">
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
              <MirroredView mirrored={true} />
            </Stack>
            <Stack layout="row" align="center" gap="1.5">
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
    </ResponsiveGrid>
  );
}
