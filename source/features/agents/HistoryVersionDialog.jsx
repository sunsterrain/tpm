import { Box } from "../../shared/ui/Box.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { AgentDetails } from "./AgentDetails.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SaveAiCharacterChangesButton } from "./ui/SaveAiCharacterChangesButton.jsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { AgentsHistoryVersionCancelButton } from "./AgentLibraryElements.jsx";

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
}) {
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
                      const matchingUserCharacter = userCharacters.find(
                        (userCharacter) => userCharacter.id === editingCharacter.id,
                      );
                      if (!matchingUserCharacter) return;
                      const versionData = {
                        ...matchingUserCharacter,
                        ...matchingCharacterVersion.data,
                        syncedAt: null,
                      };
                      setUserCharacters((previousUserCharacters) =>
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
