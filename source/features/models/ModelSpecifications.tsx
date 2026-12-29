import { ModelCapability } from "./ModelCapability.tsx";
import { listModelFacts } from "./modelFacts.ts";
import { ModelPricingDetails } from "./ModelPricingDetails.tsx";

import { PricingGrid } from "./PricingGrid.tsx";

import { Trans } from "@lingui/react";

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
    <div className="flex flex-col gap-4">
      {listModelFacts(modelInfo, translate).map((item) => (
        <PricingGrid key={item.label}>
          <p className="text-slate-600 dark:text-slate-400 col-span-1">{item.label}</p>
          <div className="col-span-2">
            <p className="font-medium text-slate-900 dark:text-white break-words sm:break-normal">
              {item.value}
            </p>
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
      <div className="flex gap-4">
        <p className="text-slate-600 dark:text-slate-400 w-[139px]">
          <Trans id="Features" />
        </p>
        <div className="grid grid-cols-2 @[550px]:grid-cols-3 gap-2">
          {capabilities!.map((capability) => (
            <ModelCapability key={capability.label} {...capability} translate={translate} />
          ))}
        </div>
      </div>
      {providerToolDetails.length > 0 ? (
        <div className="flex gap-4">
          <p className="text-slate-600 dark:text-slate-400 w-[139px]">
            <Trans id="Provider tools" />
          </p>
          <div className="flex flex-wrap gap-2">
            {providerToolDetails.map((item) => (
              <div className="flex items-center gap-2 cursor-default" key={item!.id}>
                <span className="p-1 rounded-md bg-green-100 dark:bg-green-800">
                  <img src={item!.iconURL} alt={item!.name} className="w-3.5 h-3.5 dark:invert" />
                </span>
                <span className="text-sm text-slate-900 dark:text-white">{item!.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {modelInfo.source || modelInfo.system ? null : (
        <div className="grid grid-cols-3 gap-4 max-w-md w-full">
          <p className="text-slate-600 dark:text-slate-400 col-span-1">
            <Trans id="JSON source" />
          </p>
          <div className="col-span-2">
            <LinkButton
              data-element-id="models-detail-json-toggle-button"
              onClick={() => setShowMore(!showMore)}
              variant="linkAuto"
              className="font-semibold"
            >
              {showMore ? <Trans id="Hide source" /> : <Trans id="Show source" />}
            </LinkButton>
          </div>
        </div>
      )}
    </div>
  );
}
