import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import type { Model, Agent } from "../../shared/types";

import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { AgentDetails } from "./AgentDetails.tsx";

import { SaveAiCharacterChangesButton } from "./ui/SaveAiCharacterChangesButton.tsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";

import type { Dispatch, SetStateAction } from "react";

interface HistoryVersionDialogProps {
  matchingCharacterVersion: any;
  setMatchingCharacterVersion: (value: null) => void;
  allModels: Model[];
  historyVersions: { id: string; createdAt: any; revertedFromID: string }[];
  editingCharacter: any;
  userCharacters: Agent[] | null;
  setUserCharacters: (charactersOrUpdater: (previousUserCharacters: Agent[]) => any[]) => void;
  scheduleSync: () => void;
  recordNewCharacterVersion: (value: {
    characterID: string;
    versionData: any;
    revertedFromID: string;
  }) => void;
  setShowAddCharacter: Dispatch<SetStateAction<boolean>>;
  setEditingCharacter: (character: null) => void;
}

export function HistoryVersionDialog({
  matchingCharacterVersion,
  setMatchingCharacterVersion,
  allModels,
  historyVersions,
  editingCharacter,
  userCharacters,
  setUserCharacters,
  scheduleSync,
  recordNewCharacterVersion,
  setShowAddCharacter,
  setEditingCharacter,
}: HistoryVersionDialogProps) {
  return (
    <AppDialog
      data-element-id="agents-history-version-dialog"
      size="5xl"
      open={!!matchingCharacterVersion}
      setOpen={() => {
        setMatchingCharacterVersion(null);
      }}
      showCloseButton={false}
    >
      <div className="min-h-screen">
        {matchingCharacterVersion ? (
          <div className="flex flex-col gap-4">
            <AgentDetails
              character={matchingCharacterVersion.data}
              showKnowledgeBaseSection={true}
              allModels={allModels}
            />
            <div className="flex gap-2 justify-center">
              {matchingCharacterVersion.id === historyVersions[0]?.id ? (
                <SaveAiCharacterChangesButton
                  onClick={() => {
                    setMatchingCharacterVersion(null);
                  }}
                >
                  <span>
                    <Trans id="Close" />
                  </span>
                </SaveAiCharacterChangesButton>
              ) : (
                <>
                  <SaveAiCharacterChangesButton
                    onClick={() => {
                      if (!matchingCharacterVersion || !editingCharacter) return;
                      const matchingUserCharacter = userCharacters!.find(
                        (userCharacter: Agent) => userCharacter.id === editingCharacter.id,
                      );
                      if (!matchingUserCharacter) return;
                      const versionData = {
                        ...matchingUserCharacter,
                        ...matchingCharacterVersion.data,
                        syncedAt: null,
                      };
                      setUserCharacters((previousUserCharacters: Agent[]) =>
                        previousUserCharacters.map((previousUserCharacter) =>
                          previousUserCharacter.id === matchingUserCharacter.id
                            ? versionData
                            : previousUserCharacter,
                        ),
                      );
                      scheduleSync();
                      recordNewCharacterVersion({
                        characterID: versionData.id,
                        versionData,
                        revertedFromID: matchingCharacterVersion.id,
                      });
                      setShowAddCharacter(false);
                      setEditingCharacter(null);
                      setMatchingCharacterVersion(null);
                      toast.success(
                        CoreI18n._(
                          "Successfully rolled back to the previous version of the AI agent",
                        ),
                      );
                    }}
                  >
                    <span>
                      <Trans id="Rollback" />
                    </span>
                  </SaveAiCharacterChangesButton>
                  <AgentsHistoryVersionCancelButton
                    data-element-id="agents-history-version-cancel-button"
                    onClick={() => {
                      setMatchingCharacterVersion(null);
                    }}
                  >
                    <span>
                      <Trans id="Cancel" />
                    </span>
                  </AgentsHistoryVersionCancelButton>
                </>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </AppDialog>
  );
}

function AgentsHistoryVersionCancelButton(props: ButtonProps) {
  return (
    <Button
      className="inline-flex items-center text-gray-900 dark:text-white rounded-md font-medium gap-1 transition-colors text-sm p-2 aspect-square whitespace-nowrap border disabled:cursor-not-allowed border-transparent -me-2 sm:me-0 h-fit sm:h-auto sm:aspect-auto sm:px-4 sm:py-2 sm:bg-gray-200 hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:focus-visible:ring-offset-black"
      {...props}
    />
  );
}
