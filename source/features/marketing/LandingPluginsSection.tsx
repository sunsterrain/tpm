import { Stack } from "../../shared/ui/Stack.tsx";
import {
  LandingPageHeading,
  LandingFooterCallRow,
  LandingCheckGrid,
  LandingCheckRow,
} from "./LandingPageElements.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { WidgetsIcon } from "../../shared/icons/WidgetsIcon.tsx";
import { PanelLayoutIcon } from "../../shared/icons/PanelLayoutIcon.tsx";
import { SparkleQuillIcon } from "../../shared/icons/SparkleQuillIcon.tsx";
import { ShareIcon } from "../../shared/icons/ShareIcon.tsx";
import { WebSearchDemo } from "./WebSearchDemo.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import type { MouseEvent } from "react";

interface LandingPluginsSectionProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingPluginsSection({ ctaText, onBuyClick }: LandingPluginsSectionProps) {
  const { _ } = useLingui();
  return (
    <Stack space="10" mx="auto">
      <LandingPageHeading>
        <Trans
          id="s_zDAe"
          /* Use plugins or <0> build your own</0> */ components={{
            0: <Text inlineBlock />,
          }}
        />
      </LandingPageHeading>
      <LandingFooterCallRow>
        <LandingCheckGrid
          as="ul"
          columns={{
            base: 2,
            md: 4,
          }}
        >
          {[
            {
              text: _({
                id: "dftmgu" /* Multiple plugins available */,
              }),
              shorterText: _({
                id: "B94Hx2" /* Pre-built plugins */,
              }),
              icon: WidgetsIcon,
            },
            {
              text: _({
                id: "65XUfL" /* Create any plugins */,
              }),
              shorterText: _({
                id: "65XUfL" /* Create any plugins */,
              }),
              icon: PanelLayoutIcon,
            },
            {
              text: _({
                id: "gJ_REq" /* Fully customizable outputs */,
              }),
              shorterText: _({
                id: "40XiIe" /* Customizable outputs */,
              }),
              icon: SparkleQuillIcon,
            },
            {
              text: _({
                id: "1D-V-f" /* Flexible to any integration */,
              }),
              shorterText: _({
                id: "LG2e24" /* Easy integration */,
              }),
              icon: ShareIcon,
            },
          ].map((item, index) => (
            <LandingCheckRow as="li" key={index}>
              <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
              <Text from="small" hidden>
                {item.text}
              </Text>
              <Text block from="onlyPhone">
                {item.shorterText}
              </Text>
            </LandingCheckRow>
          ))}
        </LandingCheckGrid>
      </LandingFooterCallRow>
      <WebSearchDemo />
      <LandingBuyLicenseButton placement="plugins" ctaText={ctaText} onClick={onBuyClick} />
    </Stack>
  );
}
