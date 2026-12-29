import type { Dispatch, SetStateAction, ComponentProps } from "react";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { Agent } from "../../shared/types";

function StoreAgentCard(props: StackProps) {
  return <Box line="slate" highlight="glass" rounded="xl" bordered group {...props} />;
}

function StoreAgentCardBody(props: ComponentProps<typeof Row>) {
  return <Row padding="4" justify="start" gap="2" fullWidth {...props} />;
}

function StoreAgentDescription(props: StackProps) {
  return <Stack weight="normal" textSize="xs" tone="captionGray" lineClamp="2" mt="1" {...props} />;
}

interface AgentStoreResultsProps {
  searchText: string;
  matchingAgents: Agent[] | Record<string, any>[];
  agentsByCategory: any[];
  installedIDs: (string | undefined)[];
  isSelectingMultiple: boolean;
  selectedAgentIDs: string[];
  setSelectedAgentIDs: Dispatch<SetStateAction<string[]>>;
  onSelected: (event: string[]) => void;
}

export function AgentStoreResults({
  searchText,
  matchingAgents,
  agentsByCategory,
  installedIDs,
  isSelectingMultiple,
  selectedAgentIDs,
  setSelectedAgentIDs,
  onSelected,
}: AgentStoreResultsProps) {
  const { _ } = useLingui();
  return (
    <ContainerBox overflow="auto" my="2">
      {searchText && matchingAgents.length === 0 ? (
        <Box textAlign="center" tone="captionGray">
          <Trans id="pvU-A0" /* No agents found */ />
        </Box>
      ) : null}
      <Stack my="4" space="8">
        {agentsByCategory.map((item) => (
          <div className="scroll-mt-32 md:scroll-mt-[7.3rem]" id={item.id} key={item.id}>
            <Stack textSize="2xl" weight="semibold" mb="4">
              {item.title}
            </Stack>
            <ResponsiveGrid
              columns={{
                base: 1,
                "@750": 2,
                "@1000": 3,
                "@1500": 4,
              }}
              gap={4}
            >
              {item.data.map((character: Agent) => (
                <StoreAgentCard key={character.id}>
                  <SplitRow overflow="hidden">
                    <StoreAgentCardBody>
                      <Stack shrinkNone>
                        <ResolvedImageAndCharacterAvatar character={character} size="medium" />
                      </Stack>
                      <Stack fullWidth>
                        <Row justify="start" gap="1" wrapItems>
                          <Stack weight="semibold">{character.title}</Stack>
                        </Row>
                        <StoreAgentDescription>{character.description}</StoreAgentDescription>
                      </Stack>
                    </StoreAgentCardBody>
                    <Stack padding="4">
                      {installedIDs.includes(character.id) ? (
                        <CenteredRow gap="2" textSize="sm">
                          <CheckIcon tone="green-500" />
                        </CenteredRow>
                      ) : isSelectingMultiple ? (
                        <LabeledCheckbox
                          data-element-id="agents-store-agent-checkbox"
                          data-element-key={character.id}
                          checked={selectedAgentIDs.includes(character.id)}
                          onChange={() => {
                            if (selectedAgentIDs.includes(character.id)) {
                              setSelectedAgentIDs((previousItems) =>
                                previousItems.filter(
                                  (previousItem) => previousItem !== character.id,
                                ),
                              );
                            } else {
                              setSelectedAgentIDs((previousItems) => [
                                ...previousItems,
                                character.id,
                              ]);
                            }
                          }}
                        />
                      ) : (
                        <ActionButton
                          data-element-id="agents-store-agent-install-button"
                          data-element-key={character.id}
                          onClick={() => {
                            onSelected([character.id]);
                            setSelectedAgentIDs([]);
                          }}
                          {...tooltip(
                            _({
                              id: "TKQ7K-" /* Install */,
                            }),
                          )}
                          variant="success"
                          gap="2"
                          padding="compact"
                        >
                          <PlusIcon />
                        </ActionButton>
                      )}
                    </Stack>
                  </SplitRow>
                </StoreAgentCard>
              ))}
            </ResponsiveGrid>
          </div>
        ))}
      </Stack>
    </ContainerBox>
  );
}
