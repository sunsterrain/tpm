import { trustedBrandLogos } from "../TeamPromotionPanel.jsx";

import { Trans } from "@lingui/react";

import { CenteredRow } from "../../components/ui/CenteredRow.jsx";

import { PartnerLogoSprite } from "../../components/icons/PartnerLogoSprite.jsx";
import {
  Businesses0WorldwideHavCard,
  Businesses0WorldwideHavColumn,
  Businesses0WorldwideHavSection,
  Businesses0WorldwideHavText,
  TeamLogoStrip,
} from "./TeamPromotionPanelViewElements.jsx";
export function TeamPromotionPanelView() {
  return (
    <Businesses0WorldwideHavSection as="section">
      <Businesses0WorldwideHavColumn>
        <Businesses0WorldwideHavCard>
          <Businesses0WorldwideHavText>
            <Trans
              id="mH7CzF"
              /* 5,000+ businesses<0/>worldwide have joined us */ components={{
                0: <br />,
              }}
            />
          </Businesses0WorldwideHavText>
        </Businesses0WorldwideHavCard>
        <TeamLogoStrip>
          <div className="flex marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`a-${index}`}>
                <PartnerLogoSprite
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                />
              </CenteredRow>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`b-${index}`}>
                <PartnerLogoSprite
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                />
              </CenteredRow>
            ))}
          </div>
        </TeamLogoStrip>
      </Businesses0WorldwideHavColumn>
    </Businesses0WorldwideHavSection>
  );
}
