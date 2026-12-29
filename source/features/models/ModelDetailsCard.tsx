import type {
  ComponentProps,
  Dispatch,
  MouseEvent,
  MouseEventHandler,
  SetStateAction,
} from "react";

import { Trans } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ModelEditButtons } from "./ModelEditButtons.tsx";
import { ModelJson } from "./ModelJson.tsx";
import { SetDefaultModelButtons } from "./SetDefaultModelButtons.tsx";
import { ModelSpecifications } from "./ModelSpecifications.tsx";

import { TabBar } from "../../shared/ui/TabBar.tsx";

import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";

import type { Model, Translate } from "../../shared/types";

function DefaultModelBadge() {
  return (
    <DefaultSection>
      <CheckIcon className="w-4 h-4" />
      <span className="text-xs font-semibold">
        <Trans id="Default" />
      </span>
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
      <div className="px-4 antialiased">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center justify-start gap-2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-semibold">{modelInfo.title}</span>
              {isDefault ? <DefaultModelBadge /> : null}
            </div>
          </div>
          <div className="flex items-center gap-1">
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
          </div>
        </div>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={isDuplicating || updateModelSettingLoading}
        />
      </div>
      <div className="px-4 pb-6 flex-1 overflow-y-auto custom-scrollbar">
        {selectedTab?.id === "overview" ? (
          <div className="flex flex-col gap-4">
            {modelInfo.details ? (
              <div className="text-sm text-slate-600 dark:text-slate-400">{modelInfo.details}</div>
            ) : null}
            <div className="text-sm">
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
            </div>
          </div>
        ) : null}
        {extraTabs!.map((extraTab: any) =>
          selectedTab?.id === extraTab.id ? <div key={extraTab.id}>{extraTab.content}</div> : null,
        )}
      </div>
    </DefaultCard>
  );
}

function DefaultCard(props: ComponentProps<"div">) {
  return (
    <div
      className="@container flex flex-col gap-4 py-4 w-full sm:h-full rounded-xl bg-slate-50 dark:bg-white/5"
      {...props}
    />
  );
}

function DefaultSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-1 rounded-full py-1 cursor-default ps-1.5 pe-2 bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-200"
      {...props}
    />
  );
}
