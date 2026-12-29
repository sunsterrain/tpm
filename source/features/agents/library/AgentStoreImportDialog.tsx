import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { AgentStore } from "../AgentStore.tsx";

import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import type { Agent } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface AgentStoreImportDialogProps {
  isAgentsStoreDialogOpen: boolean;
  setIsAgentsStoreDialogOpen: Dispatch<SetStateAction<boolean>>;
  builtInAgents: Record<string, any>[];
  allAgents: Agent[];
  setUserCharacters: (next: any) => void;
  userCharacters: Agent[] | null;
  scheduleSync: () => void;
  recordNewCharacterVersion: (value: {
    characterID: string;
    versionData: { id: string; sourceID: string | null | undefined };
  }) => void;
}

/** Browse the built-in agents and add copies of the chosen ones to the library. */
export function AgentStoreImportDialog({
  isAgentsStoreDialogOpen,
  setIsAgentsStoreDialogOpen,
  builtInAgents,
  allAgents,
  setUserCharacters,
  userCharacters,
  scheduleSync,
  recordNewCharacterVersion,
}: AgentStoreImportDialogProps) {
  return (
    <AgentsStoreDialogView
      open={isAgentsStoreDialogOpen}
      setOpen={setIsAgentsStoreDialogOpen}
      onSelected={(event) => {
        const importedAgents = event
          .map((id) => {
            const matchingBuiltInAgent = builtInAgents.find(
              (builtInAgent) => builtInAgent.id === id,
            );
            if (!(allAgents || []).find((agent) => agent.id === id || agent.sourceID === id))
              return matchingBuiltInAgent;
          })
          .filter(Boolean)
          .map((item) => ({
            ...item,
            id: "a-" + uuidv4(),
            sourceID: item!.id,
          }));
        setUserCharacters([...(userCharacters || []), ...importedAgents]);
        scheduleSync();
        importedAgents.forEach((versionData) => {
          recordNewCharacterVersion({
            characterID: versionData.id,
            versionData,
          });
        });
        toast.success(CoreI18n._("Added to your agents"));
      }}
      installedIDs={allAgents?.flatMap((agent) => [agent.id, agent.sourceID]).filter(Boolean) || []}
    />
  );
}

interface AgentsStoreDialogViewProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSelected: (event: string[]) => void;
  installedIDs: (string | undefined)[];
}

function AgentsStoreDialogView({
  open,
  setOpen,
  onSelected,
  installedIDs,
}: AgentsStoreDialogViewProps) {
  return (
    <AppDialog
      data-element-id="agents-store-dialog"
      open={open}
      setOpen={setOpen}
      size="7xl"
      showCloseButton={false}
      position="top"
    >
      <AgentStore
        installedIDs={installedIDs}
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
