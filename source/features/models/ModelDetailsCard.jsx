import { SetDefaultModelButtons } from "./SetDefaultModelButtons.jsx";
import { ModelSpecifications } from "./ModelSpecifications.jsx";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.jsx";
import { ClipboardCheckIcon } from "../../shared/icons/ClipboardCheckIcon.jsx";

import { TabBar } from "../../shared/ui/TabBar.jsx";

import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { detailEditButtonClasses } from "./modelsHelpers.js";

import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";

import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";

import {
  DefaultCard,
  DefaultSection,
  ModelJsonView,
  PricingSection,
} from "./ModelDetailsCardElements.jsx";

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
  renderPrice,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
  setIsCopied,
  isCopied,
  extraTabs,
}) {
  return (
    <DefaultCard>
      <Stack px="4" antialiased>
        <WrappingRow align="center" justify="between" gap="4" className={joinClassNames()}>
          <Row justify="start" gap="2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Row gap="2">
              <Text scale="sm" className="sm:text-base" weight="semibold">
                {modelInfo.title}
              </Text>
              {isDefault ? (
                <DefaultSection>
                  <CheckIcon className="w-4 h-4" />
                  <Text scale="xs" weight="semibold">
                    <Trans id="ovBPCi" /* Default */ />
                  </Text>
                </DefaultSection>
              ) : null}
            </Row>
          </Row>
          <Row gap="1">
            {modelInfo.source || modelInfo.system ? null : (
              <Row gap="1">
                <button
                  data-element-id="models-detail-edit-button"
                  onClick={onEdit}
                  type="submit"
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "ePK91l" /* Edit */,
                  })}
                  disabled={isDuplicating || updateModelSettingLoading}
                >
                  <EditPencilIcon className="w-5 h-5" />
                </button>
                <button
                  data-element-id="models-detail-duplicate-button"
                  disabled={isDuplicating || updateModelSettingLoading}
                  onClick={duplicateModel}
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "euc6Ns" /* Duplicate */,
                  })}
                >
                  <OverlappingSquaresIcon className="w-5 h-5" />
                </button>
                <ConfirmationButton
                  data-element-id="models-detail-delete-button"
                  onConfirmed={onDelete}
                  type="submit"
                  px="2.5"
                  className={joinClassNames(detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "cnGeoo" /* Delete */,
                  })}
                  disabled={isDuplicating || updateModelSettingLoading}
                >
                  <TrashIcon className="w-5 h-5" />
                </ConfirmationButton>
              </Row>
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
                renderPrice={renderPrice}
                capabilities={capabilities}
                providerToolDetails={providerToolDetails}
                setShowMore={setShowMore}
                showMore={showMore}
              />
              {showMore ? (
                <Stack mt="2" position="relative">
                  <button
                    data-element-id="models-detail-copy-json-button"
                    onClick={() => {
                      const modelInfoJSON = JSON.stringify(modelInfo, null, 2);
                      navigator.clipboard.writeText(modelInfoJSON);
                      setIsCopied(true);
                      setTimeout(() => {
                        setIsCopied(false);
                      }, 2e3);
                    }}
                    className="absolute top-2 end-2"
                    aria-label={translate({
                      id: "kjMqSj" /* Copy JSON */,
                    })}
                  >
                    {isCopied ? (
                      <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </button>
                  <ModelJsonView>{JSON.stringify(modelInfo, null, 2)}</ModelJsonView>
                </Stack>
              ) : null}
            </Stack>
          </Column>
        ) : null}
        {extraTabs.map((extraTab) =>
          selectedTab?.id === extraTab.id ? <div key={extraTab.id}>{extraTab.content}</div> : null,
        )}
      </PricingSection>
    </DefaultCard>
  );
}
