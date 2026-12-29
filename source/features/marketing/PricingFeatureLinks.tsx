import { Column } from "../../shared/ui/Column.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Trans, useLingui } from "@lingui/react";
import {
  PricingFeatureColumns,
  PricingFeatureGroup,
  PricingFeatureHeading,
  PricingBrandLogo,
  PricingFeatureList,
} from "./LicensePricingElements.tsx";
import { pricingSections } from "./pricingSections.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";
import type { ElementType } from "react";

export function PricingFeatureLinks() {
  const { i18n } = useLingui();
  return (
    <Column as="section" mt="24" paddingSm="2" gap="8">
      <DialogHeading scale="xl3" textSizeSm="4xl">
        <Trans id="I8g_BK" /* Explore all features */ />
      </DialogHeading>
      <PricingFeatureColumns>
        {pricingSections.map((pricingSection) => (
          <PricingFeatureGroup key={pricingSection.title.id}>
            <PricingFeatureHeading>{i18n._(pricingSection.title)}</PricingFeatureHeading>
            <ul>
              {pricingSection.items.map((PricingSectionItem: any) => (
                <SplitRow as="li" py="1.5" key={PricingSectionItem.label.id}>
                  <Text scale="sm">{i18n._(PricingSectionItem.label)}</Text>
                  {PricingSectionItem.icons ? (
                    <InlineRow gap="1" noShrink>
                      {PricingSectionItem.icons.map((Icon: ElementType<any>, index: number) => (
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                          width="100%"
                          height="100%"
                          key={index}
                        />
                      ))}
                    </InlineRow>
                  ) : PricingSectionItem.logos ? (
                    <InlineRow gap="1" noShrink>
                      {PricingSectionItem.logos.map((logo: any) => {
                        if (logo.icon)
                          return (
                            <logo.icon
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300"
                              width="100%"
                              height="100%"
                              key={logo.alt}
                            />
                          );
                        if (logo.flag)
                          return (
                            <span title={i18n._(logo.alt)} key={logo.flag}>
                              {logo.flag}
                            </span>
                          );
                        if (logo.text)
                          return (
                            <Text
                              scale="8px"
                              weight="semibold"
                              rounded="base"
                              px="1.5"
                              py="0.5px"
                              uppercase
                              className={logo.color}
                              key={logo.text}
                            >
                              {logo.text}
                            </Text>
                          );
                        return (
                          <PricingBrandLogo name={logo.sprite} alt={logo.alt} key={logo.alt} />
                        );
                      })}
                    </InlineRow>
                  ) : (
                    <PricingSectionItem.icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                      width="100%"
                      height="100%"
                    />
                  )}
                </SplitRow>
              ))}
            </ul>
          </PricingFeatureGroup>
        ))}
      </PricingFeatureColumns>
      <Row justify="center" mt="-6" align="none">
        <PricingFeatureList
          data-element-id="pricing-feature-list-link"
          href="https://docs.typingmind.com/feature-list"
          target="_blank"
        >
          <Trans id="EVqBJV" /* Explore all available features */ />
          <SmallArrowRight />
        </PricingFeatureList>
      </Row>
    </Column>
  );
}
