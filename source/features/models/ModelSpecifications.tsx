import { Box } from "../../shared/ui/Box.tsx";
import { ModelCapability } from "./ModelCapability.tsx";
import { listModelFacts } from "./modelFacts.ts";
import { ModelPricingDetails } from "./ModelPricingDetails.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import {
  PricingGrid,
  ModelFactValue,
  CapabilityIconFrame,
  JsonSourceGrid,
} from "./ModelDetailsCardElements.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { Model, Translate } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ModelSpecificationsProps {
  translate: Translate;
  modelInfo: Model;
  showModelPricing: boolean;
  modelPricingEntry: any;
  capabilities: any[];
  providerToolDetails: (
    | { id: string; name: string; shortDescription: string; description: string; iconURL: string }
    | undefined
  )[];
  setShowMore: Dispatch<SetStateAction<boolean>>;
  showMore: boolean;
}

export function ModelSpecifications({
  translate,
  modelInfo,
  showModelPricing,
  modelPricingEntry,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
}: ModelSpecificationsProps) {
  return (
    <Column gap="4">
      {listModelFacts(modelInfo, translate).map((item) => (
        <PricingGrid key={item.label}>
          <Paragraph tone="body" spanCols="1">
            {item.label}
          </Paragraph>
          <Box spanCols="2">
            <ModelFactValue>{item.value}</ModelFactValue>
          </Box>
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
        <Paragraph tone="body" w="139px">
          <Trans id="PpZkda" /* Features */ />
        </Paragraph>
        <ResponsiveGrid
          columns={{
            base: 2,
            "@550": 3,
          }}
          gap={2}
        >
          {capabilities!.map((capability) => (
            <ModelCapability key={capability.label} {...capability} translate={translate} />
          ))}
        </ResponsiveGrid>
      </Row>
      {providerToolDetails.length > 0 ? (
        <Row gap="4" align="none">
          <Paragraph tone="body" w="139px">
            <Trans id="7rAV9D" /* Provider tools */ />
          </Paragraph>
          <WrappingRow gap="2">
            {providerToolDetails.map((item) => (
              <Row gap="2" cursor="default" key={item!.id}>
                <CapabilityIconFrame>
                  <Box as="img" src={item!.iconURL} alt={item!.name} box="3.5" invert="dark base" />
                </CapabilityIconFrame>
                <Text scale="sm" tone="strong">
                  {item!.name}
                </Text>
              </Row>
            ))}
          </WrappingRow>
        </Row>
      ) : null}
      {modelInfo.source || modelInfo.system ? null : (
        <JsonSourceGrid>
          <Paragraph tone="body" spanCols="1">
            <Trans id="XDMosx" /* JSON source */ />
          </Paragraph>
          <Box spanCols="2">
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
          </Box>
        </JsonSourceGrid>
      )}
    </Column>
  );
}
