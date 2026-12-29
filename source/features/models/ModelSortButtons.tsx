import type { Model } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { SortAZSection } from "./ModelListElements.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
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
    <SortAZSection>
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
        <SortDescendingIcon size="5" noShrink />
        <Text nowrap>
          <Trans id="1_ytlt" /* Sort A–Z */ />
        </Text>
      </ThemedButton>
      <ConfirmationButton
        data-element-id="models-list-sort-reset-button"
        onConfirmed={() => {
          setOpenedModelOrder(null);
          setShowHandle(false);
        }}
        hoverFill="redPressed"
        rounded="xl"
        weight="semibold"
        padding="wide"
        antialiased
        tone="white"
        fill="redStrong"
        h="10"
        confirmText={() => (
          <span
            {...tooltip(
              translate({
                id: "GdhD7H" /* Click again to confirm */,
              }),
            )}
          >
            <Trans id="Aqw8Kb" /* Sure? */ />
          </span>
        )}
      >
        <Trans id="dEgA5A" /* Cancel */ />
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
        <Trans id="DPfwMq" /* Done */ />
      </ThemedButton>
    </SortAZSection>
  );
}
