import { LandingSection } from "./ui/LandingSection.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { Trans, useLingui } from "@lingui/react";
import { LandingPrivacyHeading, LandingSideFigure } from "./LandingPageElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DatabaseKeyIcon } from "../../shared/icons/DatabaseKeyIcon.tsx";
import { DocumentBlockedIcon } from "../../shared/icons/DocumentBlockedIcon.tsx";
import { PasswordFieldIcon } from "../authentication/PasswordFieldIcon.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import type { MouseEvent } from "react";

interface LandingPrivacySectionProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingPrivacySection({ ctaText, onBuyClick }: LandingPrivacySectionProps) {
  const { _ } = useLingui();
  return (
    <LandingSection maxWidth="6xl">
      <ResponsiveGrid
        columns={{
          base: 1,
          "@860": 2,
        }}
        gap={{
          base: 10,
          sm: 16,
        }}
      >
        <Column gap="4">
          <GradientDotBadge>
            <Trans id="nKiOIS" /* Privacy & Security */ />
          </GradientDotBadge>
          <LandingPrivacyHeading>
            <Trans
              id="WydMIq"
              /* Privacy-first <0>AI workspace</0> */ components={{
                0: <Text inlineBlock />,
              }}
            />
          </LandingPrivacyHeading>
          <LandingSideFigure>
            <img loading="lazy" decoding="async" src="/assets/landing-page/McnjaoL.webp" />
          </LandingSideFigure>
        </Column>
        <Column gap="8" mtAt860="16">
          {[
            {
              title: _({
                id: "kS-qp0" /* Data stored locally by default */,
              }),
              icon: DatabaseKeyIcon,
              description: _({
                id: "91xk7U" /* Your data stays on your device by default, ensuring maximum privacy and security. */,
              }),
            },
            {
              title: _({
                id: "lNEINd" /* No training on your data */,
              }),
              icon: DocumentBlockedIcon,
              description: _({
                id: "oi9JHD" /* Your conversations are never used for AI training, guaranteeing complete confidentiality. */,
              }),
            },
            {
              title: _({
                id: "J4n8Y4" /* Encryption with password */,
              }),
              icon: PasswordFieldIcon,
              description: _({
                id: "DeOuPK" /* Secure your API credentials with password encryption for an extra layer of protection. */,
              }),
            },
          ].map((item, index) => (
            <Column textAlign="start" gap="1" key={index}>
              <item.icon className="text-slate-500 w-5 h-5 shrink-0" />
              <Text as="h5" scale="xl2" weight="medium" textSizeSm="3xl">
                {item.title}
              </Text>
              <Text as="p" tone="captionSlate">
                {item.description}
              </Text>
            </Column>
          ))}
        </Column>
      </ResponsiveGrid>
      <LandingBuyLicenseButton
        placement="security"
        ctaText={ctaText}
        onClick={onBuyClick}
        mx="auto"
      />
    </LandingSection>
  );
}
