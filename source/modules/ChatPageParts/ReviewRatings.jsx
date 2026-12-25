import { reviewRatings, AwardLeaf, StarRating } from "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Box } from "../components/ui/Box.jsx";
export function ReviewRatings() {
  const { i18n, _ } = useLingui();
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
        const { stars } = reviewRating;
        return (
          <Column align="center" gap="2" key={reviewRating.name}>
            <CenteredRow>
              <AwardLeaf />
              <Box tone="strong" textAlign="center" className="w-[106px]">
                <Paragraph nowrap scale="fine" weight="semibold">
                  {i18n._(reviewRating.title)}
                </Paragraph>
                <Paragraph scale="sm" weight="semibold">
                  <Trans
                    id="mWJ-EL"
                    /* {0} stars */ values={{
                      0: reviewRating.stars,
                    }}
                  />
                </Paragraph>
              </Box>
              <AwardLeaf mirrored={true} />
            </CenteredRow>
            <Row gap="1.5">
              <SpriteImage
                src={reviewRating.logo}
                alt={reviewRating.name}
                className="block h-5 w-5 shrink-0 object-contain"
              />
              {reviewRating.starsImage ? (
                <img
                  src={reviewRating.starsImage}
                  alt={_({
                    id: "AE6I7t" /* {stars} out of 5 */,
                    values: {
                      stars,
                    },
                  })}
                  className="h-4 w-auto shrink-0"
                />
              ) : (
                <StarRating
                  rating={reviewRating.stars}
                  className={reviewRating.starColor}
                />
              )}
            </Row>
          </Column>
        );
      })}
    </ResponsiveGrid>
  );
}
