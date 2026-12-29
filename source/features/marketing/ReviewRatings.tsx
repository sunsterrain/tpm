import { reviewRatings } from "./reviewRatingValues.ts";
import { AwardLeaf } from "./AwardLeaf.tsx";
import { StarRating } from "./StarRating.tsx";
import { useLingui, Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import type { ComponentProps } from "react";

function ReviewStarSprite(props: WithDefaults<ComponentProps<typeof SpriteImage>, "className">) {
  return <SpriteImage className="block h-5 w-5 shrink-0 object-contain" {...props} />;
}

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
              <Box tone="strong" textAlign="center" w="106px">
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
              <ReviewStarSprite src={reviewRating.logo} alt={reviewRating.name} />
              {reviewRating.starsImage ? (
                <Box
                  as="img"
                  src={reviewRating.starsImage}
                  alt={_({
                    id: "AE6I7t" /* {stars} out of 5 */,
                    values: {
                      stars,
                    },
                  })}
                  noShrink
                  h="4"
                  w="auto"
                />
              ) : (
                <StarRating rating={reviewRating.stars} className={reviewRating.starColor} />
              )}
            </Row>
          </Column>
        );
      })}
    </ResponsiveGrid>
  );
}
