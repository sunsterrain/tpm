import { tooltip } from "../../shared/ui/tooltip.ts";
import { SortAZSection } from "./ModelListElements.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Trans, useLingui } from "@lingui/react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

export function ModelSortButtons({
  setOpenedModelOrder,
  allModels,
  setShowHandle,
  openedModelOrder,
  onUpdateInstalledModelsOrder,
}) {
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
        <SortDescendingIcon className="w-5 h-5 shrink-0" />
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
