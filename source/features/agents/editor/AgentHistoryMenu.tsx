import { Box } from "../../../shared/ui/Box.tsx";
import { Menu } from "@headlessui/react";
import { Fragment } from "react";
import {
  AgentsEditorHistoryButton,
  AgentsEditorHistoryMenu,
  ChangeHistorySection,
  ButtonMenuItem,
  AgentsEditorHistoryMenuItem,
  AmountText,
  CurrentVersionText,
  AgentHeaderActions,
} from "./AgentHeaderElements.tsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { Trans } from "@lingui/react";
import { HistoryIcon } from "../../../shared/icons/libraryIcons.ts";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { InlineMono } from "../ui/InlineMono.tsx";
import { formatDistanceToNow } from "date-fns";

export function AgentHistoryMenu({
  historyVersions,
  onSelectHistoryVersion,
}: {
  historyVersions: any[];
  onSelectHistoryVersion: any;
}) {
  return (
    <Menu as={Fragment}>
      <AgentsEditorHistoryButton data-element-id="agents-editor-history-button">
        <ScreenReaderText>
          <Trans id="9isz8N" /* Change history */ />
        </ScreenReaderText>
        <HistoryIcon className="w-4 h-4 text-gray-400" />
      </AgentsEditorHistoryButton>
      <PopTransition>
        <AgentsEditorHistoryMenu
          data-element-id="agents-editor-history-menu"
          modal={false}
          anchor={{
            to: "bottom",
            gap: 8,
          }}
          w="500px"
        >
          <Stack py="1">
            <ChangeHistorySection>
              <Trans id="x6LYhd" /* Change History */ />
            </ChangeHistorySection>
            <Box overflow="yAuto" maxHeight="200px">
              {historyVersions.map((historyVersion, index) => {
                const versionNumber = historyVersions.length - index;
                const revertedFromID =
                  historyVersion.revertedFromID &&
                  historyVersions.find(
                    (candidate) => candidate.id === historyVersion.revertedFromID,
                  ) &&
                  historyVersions.length -
                    historyVersions.findIndex(
                      (candidate) => candidate.id === historyVersion.revertedFromID,
                    );
                return (
                  <ButtonMenuItem
                    onClick={() => onSelectHistoryVersion(historyVersion)}
                    disabled={!onSelectHistoryVersion || historyVersion.isDeleted}
                    key={historyVersion.id}
                  >
                    <AgentsEditorHistoryMenuItem
                      data-element-id="agents-editor-history-menu-item"
                      data-element-key={historyVersion.id}
                    >
                      <AmountText>{versionNumber}.</AmountText>
                      <Paragraph growToFill minZero>
                        {historyVersion.userName ? (
                          <>
                            <Text tone="grayInk" weight="medium" breakWords>
                              {historyVersion.userName}
                            </Text>{" "}
                            {historyVersion.isDeleted ? (
                              <Text tone="error">
                                <Trans id="-CSItM" /* deleted this agent */ />
                              </Text>
                            ) : revertedFromID ? (
                              <>
                                <Trans id="kpCbyf" /* rolled back to version */ />{" "}
                                <InlineMono>#{revertedFromID}</InlineMono>
                              </>
                            ) : (
                              <Trans id="KZgEjH" /* made changes */ />
                            )}
                          </>
                        ) : (
                          <>
                            {revertedFromID ? (
                              <>
                                <Trans id="hZN-ZZ" /* Rolled back to version */ />{" "}
                                <InlineMono>#{revertedFromID}</InlineMono>
                              </>
                            ) : (
                              <Trans id="aHBN1H" /* Changes were made */ />
                            )}
                          </>
                        )}
                        {index === 0 && (
                          <CurrentVersionText>
                            <Trans id="6vpaH4" /* (Current version) */ />
                          </CurrentVersionText>
                        )}
                      </Paragraph>
                      <AgentHeaderActions>
                        <Text scale="xs" nowrap>
                          {formatDistanceToNow(new Date(historyVersion.createdAt), {
                            addSuffix: true,
                          })}
                        </Text>
                        {onSelectHistoryVersion && (
                          <HistoryIcon className="w-3 h-3 text-gray-400" />
                        )}
                      </AgentHeaderActions>
                    </AgentsEditorHistoryMenuItem>
                  </ButtonMenuItem>
                );
              })}
            </Box>
          </Stack>
        </AgentsEditorHistoryMenu>
      </PopTransition>
    </Menu>
  );
}
