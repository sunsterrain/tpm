import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { SkillsStoreItem } from "./SkillsStoreItem.jsx";
import { AddToStoreCardButton } from "./PluginStoreElements.jsx";
import { Trans } from "@lingui/react";

export function SkillStoreResults({
  visibleSkills,
  installedUUIDs,
  installingIDs,
  multiSelectMode,
  selectedUUIDs,
  allPlugins,
  onSelectSingleUUID,
  setOpenedSkill,
  onDetailChange,
  setSelectedUUIDs,
  installSkills,
  onAddNew,
  locked,
  isDisabled,
}) {
  return (
    <ResponsiveGrid
      columns={{
        base: 1,
        "@750": 2,
        "@1000": 3,
        "@1500": 4,
      }}
      gap={4}
    >
      {visibleSkills.map((plugin) => {
        return (
          <SkillsStoreItem
            plugin={plugin}
            installed={installedUUIDs.includes(plugin.uuid)}
            installing={installingIDs.has(plugin.uuid)}
            multiSelectMode={multiSelectMode}
            checked={selectedUUIDs.includes(plugin.uuid)}
            onCardClick={() => {
              const matchingAllPlugin = allPlugins?.find(
                (allPlugin) =>
                  allPlugin.sourceUUID === plugin.uuid || allPlugin.uuid === plugin.uuid,
              );
              if (matchingAllPlugin) onSelectSingleUUID(matchingAllPlugin.uuid);
              else {
                setOpenedSkill(plugin);
                onDetailChange?.(true);
              }
            }}
            onCheckboxChange={() => {
              const uuid = plugin.uuid;
              setSelectedUUIDs((previousSelectedUUIDs) =>
                previousSelectedUUIDs.includes(uuid)
                  ? previousSelectedUUIDs.filter((selectedUUID) => selectedUUID !== uuid)
                  : [...previousSelectedUUIDs, uuid],
              );
            }}
            onInstallClick={() =>
              installSkills([plugin.uuid], {
                openSettings: true,
              })
            }
            key={plugin.uuid}
          />
        );
      })}
      {onAddNew && !multiSelectMode ? (
        <AddToStoreCardButton
          data-element-id="skills-store-add-card-button"
          onClick={onAddNew}
          disabled={locked || isDisabled}
        >
          <Trans id="C_t3EV" /* Add new skill */ />
        </AddToStoreCardButton>
      ) : null}
    </ResponsiveGrid>
  );
}
