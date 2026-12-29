import type { Model } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.tsx";

import { Trans, useLingui } from "@lingui/react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ModelSortButtonsProps {
  setOpenedModelOrder: Dispatch<SetStateAction<unknown[] | null>>;
  allModels: Model[];
  setShowHandle: Dispatch<SetStateAction<boolean>>;
  openedModelOrder: unknown[] | null;
  onUpdateInstalledModelsOrder: (event: unknown[]) => void;
}

export function ModelSortButtons({
  setOpenedModelOrder,
  allModels,
  setShowHandle,
  openedModelOrder,
  onUpdateInstalledModelsOrder,
}: ModelSortButtonsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-stretch justify-end gap-2">
      <ThemedButton
        data-element-id="models-list-sort-by-name-button"
        onClick={() => {
          setOpenedModelOrder(
            allModels
              .filter((model) => model.installed)
              .sort((left, right) =>
                (left.title || "").localeCompare(right.title || "", undefined, {
                  numeric: true,
                  sensitivity: "base",
                }),
              )
              .map((item) => item.id),
          );
        }}
        theme="light-slate"
        className="me-auto"
      >
        <SortDescendingIcon className="w-5 h-5 shrink-0" />
        <span className="whitespace-nowrap">
          <Trans id="Sort A–Z" />
        </span>
      </ThemedButton>
      <ConfirmationButton
        data-element-id="models-list-sort-reset-button"
        onConfirmed={() => {
          setOpenedModelOrder(null);
          setShowHandle(false);
        }}
        className="hover:bg-red-600/80 active:bg-red-600/75 rounded-xl font-semibold px-4 antialiased text-white bg-red-600 h-10"
        confirmText={() => (
          <span {...tooltip(translate("Click again to confirm"))}>
            <Trans id="Sure?" />
          </span>
        )}
      >
        <Trans id="Cancel" />
      </ConfirmationButton>
      <ThemedButton
        data-element-id="models-list-sort-save-button"
        onClick={async () => {
          if (openedModelOrder) {
            await onUpdateInstalledModelsOrder(openedModelOrder);
          }
          setOpenedModelOrder(null);
          setShowHandle(false);
        }}
        theme="slate"
        size="size10"
      >
        <Trans id="Done" />
      </ThemedButton>
    </div>
  );
}
