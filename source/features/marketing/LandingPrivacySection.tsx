import { LandingSection } from "./ui/LandingSection.tsx";

import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { Trans, useLingui } from "@lingui/react";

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
  const { _: translate } = useLingui();
  return (
    <LandingSection className="max-w-6xl">
      <div className="grid grid-cols-1 @[860px]:grid-cols-2 gap-10 sm:gap-16">
        <div className="flex flex-col gap-4">
          <GradientDotBadge>
            <Trans id={"Privacy & Security"} />
          </GradientDotBadge>
          <h2 className="text-start text-5xl sm:text-6xl font-semibold">
            <Trans
              id="Privacy-first <0>AI workspace</0>"
              components={{
                0: <span className="inline-block" />,
              }}
            />
          </h2>
          <div className="aspect-square hidden ms-8 @[860px]:block w-[300px]">
            <img loading="lazy" decoding="async" src="/assets/landing-page/McnjaoL.webp" />
          </div>
        </div>
        <div className="flex flex-col gap-8 @[860px]:mt-16">
          {[
            {
              title: translate("Data stored locally by default"),
              icon: DatabaseKeyIcon,
              description: translate(
                "Your data stays on your device by default, ensuring maximum privacy and security.",
              ),
            },
            {
              title: translate("No training on your data"),
              icon: DocumentBlockedIcon,
              description: translate(
                "Your conversations are never used for AI training, guaranteeing complete confidentiality.",
              ),
            },
            {
              title: translate("Encryption with password"),
              icon: PasswordFieldIcon,
              description: translate(
                "Secure your API credentials with password encryption for an extra layer of protection.",
              ),
            },
          ].map((item, index) => (
            <div className="flex flex-col text-start gap-1" key={index}>
              <item.icon className="text-slate-500 w-5 h-5 shrink-0" />
              <h5 className="text-2xl font-medium sm:text-3xl">{item.title}</h5>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <LandingBuyLicenseButton
        placement="security"
        ctaText={ctaText}
        onClick={onBuyClick}
        className="mx-auto"
      />
    </LandingSection>
  );
}
