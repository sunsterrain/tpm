import { Trans } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ModelEditButtons } from "./ModelEditButtons.tsx";
import { ModelJson } from "./ModelJson.tsx";
import { SetDefaultModelButtons } from "./SetDefaultModelButtons.tsx";
import { ModelSpecifications } from "./ModelSpecifications.tsx";

import { TabBar } from "../../shared/ui/TabBar.tsx";

import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";

import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";

import { DefaultCard, PricingSection, DefaultSection } from "./ModelDetailsCardElements.tsx";
import type { Model, Translate } from "../../shared/types";
import type { Dispatch, MouseEvent, MouseEventHandler, SetStateAction } from "react";

function DefaultModelBadge() {
  return (
    <DefaultSection>
      <CheckIcon size="4" />
      <Text scale="xs" weight="semibold">
        <Trans id="ovBPCi" /* Default */ />
      </Text>
    </DefaultSection>
  );
}

interface ModelDetailsCardProps {
  modelInfo: Model;
  isDefault: boolean;
  onEdit: MouseEventHandler<HTMLButtonElement>;
  translate: Translate;
  isDuplicating: boolean;
  updateModelSettingLoading: boolean;
  duplicateModel: MouseEventHandler<HTMLButtonElement>;
  onDelete: () => void;
  canSetAsDefault: boolean;
  onSetDefault: (event: MouseEvent<any>) => void;
  showAddMultipleModelsAsDefault: boolean;
  multiModelsSelected: boolean;
  onToggleMultiDefault: MouseEventHandler<HTMLButtonElement>;
  tabList: any[];
  selectedTab: any;
  setSelectedTab: Dispatch<SetStateAction<{ id: string; label: string }>>;
  showModelPricing: boolean;
  modelPricingEntry: any;
  capabilities: any[];
  providerToolDetails: (
    | { id: string; name: string; shortDescription: string; description: string; iconURL: string }
    | undefined
  )[];
  setShowMore: Dispatch<SetStateAction<boolean>>;
  showMore: boolean;
  extraTabs: any;
}

export function ModelDetailsCard({
  modelInfo,
  isDefault,
  onEdit,
  translate,
  isDuplicating,
  updateModelSettingLoading,
  duplicateModel,
  onDelete,
  canSetAsDefault,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  multiModelsSelected,
  onToggleMultiDefault,
  tabList,
  selectedTab,
  setSelectedTab,
  showModelPricing,
  modelPricingEntry,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
  extraTabs,
}: ModelDetailsCardProps) {
  return (
    <DefaultCard>
      <Stack px="4" antialiased>
        <WrappingRow align="center" justify="between" gap="4">
          <Row justify="start" gap="2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Row gap="2">
              <Text scale="sm" textSizeSm="base" weight="semibold">
                {modelInfo.title}
              </Text>
              {isDefault ? <DefaultModelBadge /> : null}
            </Row>
          </Row>
          <Row gap="1">
            {modelInfo.source || modelInfo.system ? null : (
              <ModelEditButtons
                onEdit={onEdit}
                onDuplicate={duplicateModel}
                onDelete={onDelete}
                disabled={isDuplicating || updateModelSettingLoading}
                translate={translate}
              />
            )}
            <SetDefaultModelButtons
              canSetAsDefault={canSetAsDefault}
              onSetDefault={onSetDefault}
              showAddMultipleModelsAsDefault={showAddMultipleModelsAsDefault}
              isDuplicating={isDuplicating}
              updateModelSettingLoading={updateModelSettingLoading}
              translate={translate}
              multiModelsSelected={multiModelsSelected}
              onToggleMultiDefault={onToggleMultiDefault}
              isDefault={isDefault}
            />
          </Row>
        </WrappingRow>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={isDuplicating || updateModelSettingLoading}
        />
      </Stack>
      <PricingSection>
        {selectedTab?.id === "overview" ? (
          <Column gap="4">
            {modelInfo.details ? (
              <Text as="div" scale="sm" tone="body">
                {modelInfo.details}
              </Text>
            ) : null}
            <Stack textSize="sm">
              <ModelSpecifications
                translate={translate}
                modelInfo={modelInfo}
                showModelPricing={showModelPricing}
                modelPricingEntry={modelPricingEntry}
                capabilities={capabilities}
                providerToolDetails={providerToolDetails}
                setShowMore={setShowMore}
                showMore={showMore}
              />
              {showMore ? <ModelJson modelInfo={modelInfo} translate={translate} /> : null}
            </Stack>
          </Column>
        ) : null}
        {extraTabs!.map((extraTab: any) =>
          selectedTab?.id === extraTab.id ? <div key={extraTab.id}>{extraTab.content}</div> : null,
        )}
      </PricingSection>
    </DefaultCard>
  );
}
