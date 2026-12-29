import type { ElementType, ComponentProps, MouseEvent } from "react";

import { Trans, useLingui } from "@lingui/react";

import { WidgetsIcon } from "../../shared/icons/WidgetsIcon.tsx";
import { PanelLayoutIcon } from "../../shared/icons/PanelLayoutIcon.tsx";
import { SparkleQuillIcon } from "../../shared/icons/SparkleQuillIcon.tsx";
import { ShareIcon } from "../../shared/icons/ShareIcon.tsx";
import { WebSearchDemo } from "./WebSearchDemo.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";

interface LandingPluginsSectionProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingPluginsSection({ ctaText, onBuyClick }: LandingPluginsSectionProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-10 mx-auto">
      <h2 className="px-4 sm:px-6 lg:px-8 mx-auto text-center text-5xl sm:text-6xl font-semibold">
        <Trans
          id="Use plugins or <0> build your own</0>"
          components={{
            0: <span className="inline-block" />,
          }}
        />
      </h2>
      <LandingFooterCallRow>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto w-fit sm:mx-0 sm:w-full">
          {[
            {
              text: translate("Multiple plugins available"),
              shorterText: translate("Pre-built plugins"),
              icon: WidgetsIcon,
            },
            {
              text: translate("Create any plugins"),
              shorterText: translate("Create any plugins"),
              icon: PanelLayoutIcon,
            },
            {
              text: translate("Fully customizable outputs"),
              shorterText: translate("Customizable outputs"),
              icon: SparkleQuillIcon,
            },
            {
              text: translate("Flexible to any integration"),
              shorterText: translate("Easy integration"),
              icon: ShareIcon,
            },
          ].map((item, index) => (
            <LandingCheckRow as="li" key={index}>
              <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
              <span className="sm:block hidden">{item.text}</span>
              <span className="block sm:hidden">{item.shorterText}</span>
            </LandingCheckRow>
          ))}
        </ul>
      </LandingFooterCallRow>
      <WebSearchDemo />
      <LandingBuyLicenseButton placement="plugins" ctaText={ctaText} onClick={onBuyClick} />
    </div>
  );
}

function LandingFooterCallRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center px-4 sm:px-6 lg:px-8 w-full max-w-none xl:max-w-5xl mx-auto"
      {...props}
    />
  );
}

function LandingCheckRow({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex text-start md:text-center md:items-center md:justify-center gap-2 text-sm font-medium"
      {...props}
    />
  );
}
