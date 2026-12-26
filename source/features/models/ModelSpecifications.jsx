import { ModelCapability } from "./ModelCapability.jsx";
import { listModelFacts } from "./modelFacts.js";
import { ModelPricingDetails } from "./ModelPricingDetails.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import {
  PricingGrid,
  ModelFactValue,
  CapabilityIconFrame,
  JsonSourceGrid,
} from "./ModelDetailsCardElements.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

export function ModelSpecifications({
  translate,
  modelInfo,
  showModelPricing,
  modelPricingEntry,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
}) {
  return (
    <Column gap="4">
      {listModelFacts(modelInfo, translate).map((item) => (
        <PricingGrid key={item.label}>
          <Paragraph tone="body" className="col-span-1">
            {item.label}
          </Paragraph>
          <div className="col-span-2">
            <ModelFactValue>{item.value}</ModelFactValue>
          </div>
        </PricingGrid>
      ))}
      {showModelPricing ? (
        <ModelPricingDetails
          modelInfo={modelInfo}
          modelPricingEntry={modelPricingEntry}
          translate={translate}
        />
      ) : null}
      <Row gap="4" align="none">
        <Paragraph tone="body" className="w-[139px]">
          <Trans id="PpZkda" /* Features */ />
        </Paragraph>
        <ResponsiveGrid
          columns={{
            base: 2,
            "@550": 3,
          }}
          gap={2}
        >
          {capabilities.map((capability) => (
            <ModelCapability key={capability.label} {...capability} translate={translate} />
          ))}
        </ResponsiveGrid>
      </Row>
      {providerToolDetails.length > 0 ? (
        <Row gap="4" align="none">
          <Paragraph tone="body" className="w-[139px]">
            <Trans id="7rAV9D" /* Provider tools */ />
          </Paragraph>
          <WrappingRow gap="2">
            {providerToolDetails.map((item) => (
              <Row gap="2" cursor="default" key={item.id}>
                <CapabilityIconFrame>
                  <img src={item.iconURL} alt={item.name} className="w-3.5 h-3.5 dark:invert" />
                </CapabilityIconFrame>
                <Text scale="sm" tone="strong">
                  {item.name}
                </Text>
              </Row>
            ))}
          </WrappingRow>
        </Row>
      ) : null}
      {modelInfo.source || modelInfo.system ? null : (
        <JsonSourceGrid>
          <Paragraph tone="body" className="col-span-1">
            <Trans id="XDMosx" /* JSON source */ />
          </Paragraph>
          <div className="col-span-2">
            <LinkButton
              data-element-id="models-detail-json-toggle-button"
              onClick={() => setShowMore(!showMore)}
              variant="linkAuto"
              weight="semibold"
            >
              {showMore ? (
                <Trans id="OSyEAt" /* Hide source */ />
              ) : (
                <Trans id="Y6SK9K" /* Show source */ />
              )}
            </LinkButton>
          </div>
        </JsonSourceGrid>
      )}
    </Column>
  );
}
