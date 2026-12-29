import type { ComponentProps, ElementType } from "react";

import { BrandLogo } from "./ui/BrandLogo.tsx";

import { Trans, useLingui } from "@lingui/react";

import { pricingSections } from "./pricingSections.tsx";

import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";

export function PricingFeatureLinks() {
  const { i18n } = useLingui();
  return (
    <section className="flex flex-col mt-24 sm:p-2 gap-8">
      <h2 className="text-center text-3xl font-semibold sm:text-4xl">
        <Trans id="Explore all features" />
      </h2>
      <div className="w-full gap-x-10 columns-1 sm:columns-2">
        {pricingSections.map((pricingSection) => (
          <div
            className="mb-6 break-inside-avoid cursor-default text-start"
            key={pricingSection.title.id}
          >
            <h3 className="pb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {i18n._(pricingSection.title)}
            </h3>
            <ul>
              {pricingSection.items.map((PricingSectionItem: any) => (
                <li
                  className="flex justify-between items-center py-1.5"
                  key={PricingSectionItem.label.id}
                >
                  <span className="text-sm">{i18n._(PricingSectionItem.label)}</span>
                  {PricingSectionItem.icons ? (
                    <span className="flex items-center gap-1 shrink-0">
                      {PricingSectionItem.icons.map((Icon: ElementType<any>, index: number) => (
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                          width="100%"
                          height="100%"
                          key={index}
                        />
                      ))}
                    </span>
                  ) : PricingSectionItem.logos ? (
                    <span className="flex items-center gap-1 shrink-0">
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
                            <span
                              className={`text-[8px] font-semibold rounded px-1.5 py-[0.5px] uppercase ${logo.color ?? ""}`}
                              key={logo.text}
                            >
                              {logo.text}
                            </span>
                          );
                        return (
                          <BrandLogo
                            className="block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"
                            name={logo.sprite}
                            alt={logo.alt}
                            key={logo.alt}
                          />
                        );
                      })}
                    </span>
                  ) : (
                    <PricingSectionItem.icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                      width="100%"
                      height="100%"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex justify-center -mt-6">
        <PricingFeatureList
          data-element-id="pricing-feature-list-link"
          href="https://docs.typingmind.com/feature-list"
          target="_blank"
        >
          <Trans id="Explore all available features" />
          <SmallArrowRight />
        </PricingFeatureList>
      </div>
    </section>
  );
}

function PricingFeatureList(props: ComponentProps<"a">) {
  return (
    <a
      className="text-blue-600 dark:text-blue-400 flex items-center font-medium gap-1 transition-all text-center w-fit justify-center hover:underline mx-auto"
      {...props}
    />
  );
}
