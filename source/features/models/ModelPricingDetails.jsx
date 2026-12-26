import { ModelPrice } from "./ModelPrice.jsx";
import { PricingGrid } from "./ModelDetailsCardElements.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Row } from "../../shared/ui/Row.jsx";

export function ModelPricingDetails({ modelInfo, modelPricingEntry, translate }) {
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
              {modelPricingEntry?.prompt ? (
                <ModelPrice
                  kind="input_price"
                  label={translate({
                    id: "jEYe4x" /* Input price */,
                  })}
                  price={(1000 * modelPricingEntry.prompt).toLocaleString()}
                  note={modelPricingEntry?.prompt_tooltip}
                />
              ) : null}
              {modelPricingEntry?.completion ? (
                <ModelPrice
                  kind="output_price"
                  label={translate({
                    id: "EgVu-4" /* Output price */,
                  })}
                  price={(1000 * modelPricingEntry.completion).toLocaleString()}
                  note={modelPricingEntry?.completion_tooltip}
                />
              ) : null}
              {modelPricingEntry?.cache_creation ? (
                <ModelPrice
                  kind="cache_creation_price"
                  label={translate({
                    id: "apmNUd" /* Cache creation price */,
                  })}
                  price={(1000 * modelPricingEntry.cache_creation).toLocaleString()}
                  note={modelPricingEntry?.cache_creation_tooltip}
                />
              ) : null}
              {modelPricingEntry?.cache_read ? (
                <ModelPrice
                  kind="cache_read_price"
                  label={translate({
                    id: "YCXpaX" /* Cache read price */,
                  })}
                  price={(1000 * modelPricingEntry.cache_read).toLocaleString()}
                  note={modelPricingEntry?.cache_read_tooltip}
                />
              ) : null}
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
                {modelInfo?.pricePerMillionTokens?.prompt ? (
                  <ModelPrice
                    kind="input_price"
                    label={translate({
                      id: "jEYe4x" /* Input price */,
                    })}
                    price={modelInfo?.pricePerMillionTokens.prompt?.toLocaleString()}
                  />
                ) : null}
                {modelInfo?.pricePerMillionTokens?.completion ? (
                  <ModelPrice
                    kind="output_price"
                    label={translate({
                      id: "EgVu-4" /* Output price */,
                    })}
                    price={modelInfo.pricePerMillionTokens.completion?.toLocaleString()}
                  />
                ) : null}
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
