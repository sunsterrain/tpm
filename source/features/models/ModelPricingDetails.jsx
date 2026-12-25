import { PricingGrid } from "./ModelDetailsCardElements.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Row } from "../../shared/ui/Row.jsx";

export function ModelPricingDetails({ modelInfo, modelPricingEntry, renderPrice, translate }) {
  return (
    <PricingGrid>
      <Paragraph tone="body" className="col-span-1">
        <Trans id="aHCEmh" /* Pricing */ />
        <span className="text-[11px]">
          {" "}
          <span dir="auto">
            <Trans id="QRzxq5" /* /1M tokens */ />
          </span>
        </span>
      </Paragraph>
      <Text as="div" tone="strong" weight="medium">
        {modelInfo?.source ? (
          modelPricingEntry?.prompt || modelPricingEntry?.completion ? (
            <Row gap="4">
              {modelPricingEntry?.prompt
                ? renderPrice({
                    price: (1e3 * modelPricingEntry.prompt).toLocaleString(),
                    label: translate({
                      id: "jEYe4x" /* Input price */,
                    }),
                    tooltip: modelPricingEntry?.prompt_tooltip,
                    id: "input_price",
                  })
                : null}
              {modelPricingEntry?.completion
                ? renderPrice({
                    price: (1e3 * modelPricingEntry.completion).toLocaleString(),
                    label: translate({
                      id: "EgVu-4" /* Output price */,
                    }),
                    tooltip: modelPricingEntry?.completion_tooltip,
                    id: "output_price",
                  })
                : null}
              {modelPricingEntry?.cache_creation
                ? renderPrice({
                    price: (1e3 * modelPricingEntry.cache_creation).toLocaleString(),
                    label: translate({
                      id: "apmNUd" /* Cache creation price */,
                    }),
                    tooltip: modelPricingEntry?.cache_creation_tooltip,
                    id: "cache_creation_price",
                  })
                : null}
              {modelPricingEntry?.cache_read
                ? renderPrice({
                    price: (1e3 * modelPricingEntry.cache_read).toLocaleString(),
                    label: translate({
                      id: "YCXpaX" /* Cache read price */,
                    }),
                    tooltip: modelPricingEntry?.cache_read_tooltip,
                    id: "cache_read_price",
                  })
                : null}
            </Row>
          ) : (
            <Trans id="OJx3wK" /* Not available */ />
          )
        ) : (
          <>
            {modelInfo?.pricePerMillionTokens?.prompt === 0 &&
            modelInfo?.pricePerMillionTokens?.completion === 0 ? (
              <Trans id="2POOFK" /* Free */ />
            ) : modelInfo?.pricePerMillionTokens?.prompt ||
              modelInfo?.pricePerMillionTokens?.completion ? (
              <Row gap="4">
                {modelInfo?.pricePerMillionTokens?.prompt
                  ? renderPrice({
                      price: modelInfo?.pricePerMillionTokens.prompt?.toLocaleString(),
                      label: translate({
                        id: "jEYe4x" /* Input price */,
                      }),
                      id: "input_price",
                    })
                  : null}
                {modelInfo?.pricePerMillionTokens?.completion
                  ? renderPrice({
                      price: modelInfo.pricePerMillionTokens.completion?.toLocaleString(),
                      label: translate({
                        id: "EgVu-4" /* Output price */,
                      }),
                      id: "output_price",
                    })
                  : null}
              </Row>
            ) : (
              <Trans id="OJx3wK" /* Not available */ />
            )}
          </>
        )}
      </Text>
    </PricingGrid>
  );
}
