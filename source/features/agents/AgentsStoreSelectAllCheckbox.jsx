import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { PlusIcon } from "../../services/storage/ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  sortAgentCategories,
} from "./BuiltInAgentRegistry.js";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.jsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.jsx";
import {
  StoreAgentCard,
  StoreAgentCardBody,
  StoreAgentDescription,
} from "./AgentsStoreSelectAllCheckboxElements.jsx";

export function AgentsStoreSelectAllCheckbox({ onSelected, installedIDs }) {
  const { _ } = useLingui();
  const builtInAgents = useMemo(() => getBuiltInAgents(), []);
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  const handleFilterAgentsBySearch = useMemo(
    () => filterAgentsBySearch(builtInAgents, debouncedValue),
    [debouncedValue, builtInAgents],
  );
  const agentsByCategory = useMemo(() => {
    const total = handleFilterAgentsBySearch.reduce((accumulator, item) => {
      (item.categories || []).forEach((category) => {
        let found = accumulator.find((group) => group.id === category);
        if (!found) {
          found = {
            id: category,
            title: category,
            data: [],
          };
          accumulator.push(found);
        }
        found.data.push(item);
      });
      return accumulator;
    }, []);
    return sortAgentCategories(total.filter((item) => item.data.length > 0));
  }, [handleFilterAgentsBySearch]);
  const [ids, setIds] = useState([]);
  const [showSplitRow, setShowSplitRow] = useState(false);
  const length = ids.length;
  const filtered = builtInAgents.filter(
    (builtInAgent) => !installedIDs.includes(builtInAgent.id),
  );
  const matches = filtered.length > 0;
  return (
    <div>
      <div>
        {showSplitRow ? (
          <SplitRow wrapItems gap="4">
            <CenteredRow gap="4" shrinkNone>
              <LabeledCheckbox
                data-element-id="agents-store-select-all-checkbox"
                checked={ids?.length === filtered.length}
                onChange={() => {
                  if (ids?.length === filtered.length) {
                    setIds([]);
                  } else {
                    setIds(filtered.map((item) => item.id));
                  }
                }}
                label={_({
                  id: "mCB6Je" /* Select All */,
                })}
              />
              {ids.length ? (
                <LinkButton
                  data-element-id="agents-store-clear-selection-button"
                  onClick={() => {
                    setIds([]);
                  }}
                  variant="linkAuto"
                  weight="semibold"
                >
                  <Trans
                    id="UK3fsk"
                    /* Clear Selections ({0}) */ values={{
                      0: ids.length,
                    }}
                  />
                </LinkButton>
              ) : null}
            </CenteredRow>
            <CenteredRow gap="2" nowrap>
              <ActionButton
                data-element-id="agents-store-install-selected-button"
                onClick={() => {
                  onSelected(ids);
                  setIds([]);
                  setShowSplitRow(false);
                }}
                type="submit"
                variant="success"
                gap="2"
                padding="cozy"
                disabled={ids.length === 0}
              >
                →
                <span>
                  <Trans
                    id="FSjswo"
                    /* Install selected ({selectedCount}) */ values={{
                      selectedCount: length,
                    }}
                  />
                </span>
              </ActionButton>
              <ActionButton
                data-element-id="agents-store-cancel-selection-button"
                onClick={() => {
                  setIds([]);
                  setShowSplitRow(false);
                }}
                type="submit"
                variant="danger"
                gap="2"
                padding="cozy"
              >
                <span>
                  <Trans id="OfhWJH" /* Reset */ />
                </span>
              </ActionButton>
            </CenteredRow>
          </SplitRow>
        ) : (
          <SplitRow gap="2" wrapItems>
            {matches ? (
              <CenteredRow gap="4" nowrap>
                <StoreFilterLink
                  data-element-id="agents-store-select-multiple-button"
                  onClick={() => setShowSplitRow(true)}
                >
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" /* Select multiple agents */ />
                </StoreFilterLink>
              </CenteredRow>
            ) : null}
            <GrayableTextField
              data-element-id="agents-store-search-input"
              type="search"
              ms="auto"
              className="dark:border-white/20 sm:w-auto"
              placeholder={_({
                id: "NQ-qi8" /* Search agents... */,
              })}
              value={elevenAPIKey}
              onChange={(event) => setElevenAPIKey(event.target.value)}
            />
          </SplitRow>
        )}
        <ContainerBox overflow="auto" my="2">
          {elevenAPIKey && handleFilterAgentsBySearch.length === 0 ? (
            <Box textAlign="center" tone="captionGray">
              <Trans id="pvU-A0" /* No agents found */ />
            </Box>
          ) : null}
          <Stack my="4" space="8">
            {agentsByCategory.map((item) => (
              <div
                className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                id={item.id}
                key={item.id}
              >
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
                  {item.data.map((character) => (
                    <StoreAgentCard key={character.id}>
                      <SplitRow overflow="hidden">
                        <StoreAgentCardBody>
                          <Stack shrinkNone>
                            <ResolvedImageAndCharacterAvatar
                              character={character}
                              size="medium"
                            />
                          </Stack>
                          <Stack fullWidth>
                            <Row justify="start" gap="1" wrapItems>
                              <Stack weight="semibold">{character.title}</Stack>
                            </Row>
                            <StoreAgentDescription>
                              {character.description}
                            </StoreAgentDescription>
                          </Stack>
                        </StoreAgentCardBody>
                        <Stack padding="4">
                          {installedIDs.includes(character.id) ? (
                            <CenteredRow gap="2" textSize="sm">
                              <CheckIcon className="text-green-500" />
                            </CenteredRow>
                          ) : showSplitRow ? (
                            <LabeledCheckbox
                              data-element-id="agents-store-agent-checkbox"
                              data-element-key={character.id}
                              checked={ids.includes(character.id)}
                              onChange={() => {
                                if (ids.includes(character.id)) {
                                  setIds((previousItems) =>
                                    previousItems.filter(
                                      (previousItem) =>
                                        previousItem !== character.id,
                                    ),
                                  );
                                } else {
                                  setIds((previousItems) => [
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
                                setIds([]);
                              }}
                              data-tooltip-id="global"
                              data-tooltip-content={_({
                                id: "TKQ7K-" /* Install */,
                              })}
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
      </div>
    </div>
  );
}
