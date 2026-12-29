import { ModelPrice } from "./ModelPrice.tsx";
import { PricingGrid } from "./PricingGrid.tsx";

import { Trans } from "@lingui/react";

import type { Model, Translate } from "../../shared/types";

interface ModelPricingDetailsProps {
  modelInfo: Model;
  modelPricingEntry: any;
  translate: Translate;
}

export function ModelPricingDetails({
  modelInfo,
  modelPricingEntry,
  translate,
}: ModelPricingDetailsProps) {
  return (
    <PricingGrid>
      <p className="text-slate-600 dark:text-slate-400 col-span-1">
        <Trans id="Pricing" />
        <span className="text-[11px]">
          {" "}
          <span dir="auto">
            <Trans id="/1M tokens" />
          </span>
        </span>
      </p>
      <div className="text-slate-900 dark:text-white font-medium">
        {modelInfo?.source ? (
          modelPricingEntry?.prompt || modelPricingEntry?.completion ? (
            <div className="flex items-center gap-4">
              {modelPricingEntry?.prompt ? (
                <ModelPrice
                  kind="input_price"
                  label={translate("Input price")}
                  price={(1000 * modelPricingEntry.prompt).toLocaleString()}
                  note={modelPricingEntry?.prompt_tooltip}
                />
              ) : null}
              {modelPricingEntry?.completion ? (
                <ModelPrice
                  kind="output_price"
                  label={translate("Output price")}
                  price={(1000 * modelPricingEntry.completion).toLocaleString()}
                  note={modelPricingEntry?.completion_tooltip}
                />
              ) : null}
              {modelPricingEntry?.cache_creation ? (
                <ModelPrice
                  kind="cache_creation_price"
                  label={translate("Cache creation price")}
                  price={(1000 * modelPricingEntry.cache_creation).toLocaleString()}
                  note={modelPricingEntry?.cache_creation_tooltip}
                />
              ) : null}
              {modelPricingEntry?.cache_read ? (
                <ModelPrice
                  kind="cache_read_price"
                  label={translate("Cache read price")}
                  price={(1000 * modelPricingEntry.cache_read).toLocaleString()}
                  note={modelPricingEntry?.cache_read_tooltip}
                />
              ) : null}
            </div>
          ) : (
            <Trans id="Not available" />
          )
        ) : (
          <>
            {modelInfo?.pricePerMillionTokens?.prompt === 0 &&
            modelInfo?.pricePerMillionTokens?.completion === 0 ? (
              <Trans id="Free" />
            ) : modelInfo?.pricePerMillionTokens?.prompt ||
              modelInfo?.pricePerMillionTokens?.completion ? (
              <div className="flex items-center gap-4">
                {modelInfo?.pricePerMillionTokens?.prompt ? (
                  <ModelPrice
                    kind="input_price"
                    label={translate("Input price")}
                    price={modelInfo?.pricePerMillionTokens.prompt?.toLocaleString()}
                  />
                ) : null}
                {modelInfo?.pricePerMillionTokens?.completion ? (
                  <ModelPrice
                    kind="output_price"
                    label={translate("Output price")}
                    price={modelInfo.pricePerMillionTokens.completion?.toLocaleString()}
                  />
                ) : null}
              </div>
            ) : (
              <Trans id="Not available" />
            )}
          </>
        )}
      </div>
    </PricingGrid>
  );
}
