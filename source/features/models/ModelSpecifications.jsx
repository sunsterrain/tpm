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
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

export function ModelSpecifications({
  translate,
  modelInfo,
  showModelPricing,
  modelPricingEntry,
  renderPrice,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
}) {
  return (
    <Column gap="4">
      {[
        {
          label: translate({
            id: "IzB3v0" /* Model ID */,
          }),
          value: modelInfo.modelID,
        },
        {
          label: translate({
            id: "aemBRq" /* Provider */,
          }),
          value:
            modelInfo.source ||
            translate({
              id: "8Tg_JR" /* Custom */,
            }),
        },
        {
          label: translate({
            id: "KVpqIC" /* Context length */,
          }),
          value: modelInfo.contextLength ? modelInfo.contextLength.toLocaleString() : "?",
        },
        {
          label: translate({
            id: "FWZpK9" /* API type */,
          }),
          value: modelInfo.apiType,
        },
        ...(modelInfo.releaseDate
          ? [
              {
                label: translate({
                  id: "-yA1gj" /* Release date */,
                }),
                value: modelInfo.releaseDate,
              },
            ]
          : []),
        ...(modelInfo.knowledgeCutoffDate
          ? [
              {
                label: translate({
                  id: "t1kI6Z" /* Knowledge cutoff */,
                }),
                value: modelInfo.knowledgeCutoffDate,
              },
            ]
          : []),
        ...(modelInfo.endpoint && !modelInfo.system
          ? [
              {
                label: translate({
                  id: "RrAETR" /* API endpoint */,
                }),
                value: modelInfo.endpoint,
              },
            ]
          : []),
      ].map((item) => (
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
          renderPrice={renderPrice}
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
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <Row gap="2" cursor="default" key={capability.label}>
                <Text
                  rounded="md"
                  padding="1"
                  className={joinClassNames(
                    capability.isSupported
                      ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
                      : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600",
                  )}
                  aria-label={
                    capability.isSupported
                      ? translate({
                          id: "LLMkAZ" /* supported */,
                        })
                      : translate({
                          id: "Q6cB11" /* not supported */,
                        })
                  }
                >
                  {capability.isSupported ? (
                    <Icon className="w-3.5 h-3.5" />
                  ) : (
                    <CloseIcon className="w-3.5 h-3.5" />
                  )}
                </Text>
                <Text
                  scale="sm"
                  className={joinClassNames(
                    capability.isSupported
                      ? "text-slate-900 dark:text-white"
                      : "text-neutral-400 dark:text-neutral-500",
                  )}
                >
                  {capability.label}
                </Text>
              </Row>
            );
          })}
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
