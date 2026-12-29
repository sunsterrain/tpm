import type { Model } from "../../shared/types"; import { Box } from "../../shared/ui/Box.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { AgentDetails } from "./AgentDetails.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SaveAiCharacterChangesButton } from "./ui/SaveAiCharacterChangesButton.tsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { AgentsHistoryVersionCancelButton } from "./AgentLibraryElements.tsx";
import type { Agent } from "../../shared/types";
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
      <Box minScreen>
        {matchingCharacterVersion ? (
          <Column gap="4">
            <AgentDetails
              character={matchingCharacterVersion.data}
              showKnowledgeBaseSection={true}
              allModels={allModels}
            />
            <Row gap="2" justify="center" align="none">
              {matchingCharacterVersion.id === historyVersions[0]?.id ? (
                <SaveAiCharacterChangesButton
                  onClick={() => {
                    setMatchingCharacterVersion(null);
                  }}
                >
                  <span>
                    <Trans id="yz7wBu" /* Close */ />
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
                        CoreI18n._({
                          id: "sRepeD" /* Successfully rolled back to the previous version of the AI agent */,
                        }),
                      );
                    }}
                  >
                    <span>
                      <Trans id="vHfdKp" /* Rollback */ />
                    </span>
                  </SaveAiCharacterChangesButton>
                  <AgentsHistoryVersionCancelButton
                    data-element-id="agents-history-version-cancel-button"
                    onClick={() => {
                      setMatchingCharacterVersion(null);
                    }}
                  >
                    <span>
                      <Trans id="dEgA5A" /* Cancel */ />
                    </span>
                  </AgentsHistoryVersionCancelButton>
                </>
              )}
            </Row>
          </Column>
        ) : null}
      </Box>
    </AppDialog>
  );
}
