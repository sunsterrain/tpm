import type { Dispatch, SetStateAction } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import {
  PromptTagRow,
  StorePromptTitle,
  PromptTagText,
  PromptStorePromptAddButton,
} from "./PromptStoreElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { Agent } from "../../shared/types";

interface PromptStoreResultsProps {
  searchText: string;
  visiblePrompts: Agent[] | Record<string, any>[];
  isSelectingMultiple: boolean;
  selectedPromptIDs: string[];
  setSelectedPromptIDs: Dispatch<SetStateAction<string[]>>;
  onSelected: (event: string[]) => void;
}

export function PromptStoreResults({
  searchText,
  visiblePrompts,
  isSelectingMultiple,
  selectedPromptIDs,
  setSelectedPromptIDs,
  onSelected,
}: PromptStoreResultsProps) {
  return (
    <ContainerBox overflow="auto" my="2">
      {searchText && visiblePrompts.length === 0 ? (
        <Box tone="body" textSize="base" textAlign="center">
          <Trans id="KaEIDi" /* No prompts found */ />
        </Box>
      ) : null}
      <ResponsiveGrid
        columns={{
          "@750": 2,
        }}
        gap={4}
      >
        {visiblePrompts.map((item: any) => {
          const { tag } = item;
          return (
            <PromptTagRow key={item.id}>
              <Column gap="4">
                <StorePromptTitle>{item.title}</StorePromptTitle>
                <Text
                  as="p"
                  style={{
                    overflowWrap: "anywhere",
                  }}
                  lineClamp="1"
                >
                  {item.prompt}
                </Text>
                <PromptTagText>
                  <Trans
                    id="L6Cyx4"
                    /* Tags: {promptTag} */ values={{
                      promptTag: tag,
                    }}
                  />
                </PromptTagText>
              </Column>
              {isSelectingMultiple ? (
                <LabeledCheckbox
                  data-element-id="prompt-store-prompt-checkbox"
                  data-element-key={item.id}
                  checked={selectedPromptIDs.includes(item.id)}
                  onChange={() => {
                    if (selectedPromptIDs.includes(item.id)) {
                      setSelectedPromptIDs((previousItems) =>
                        previousItems.filter((previousItem) => previousItem !== item.id),
                      );
                    } else {
                      setSelectedPromptIDs((previousItems) => [...previousItems, item.id]);
                    }
                  }}
                />
              ) : (
                <PromptStorePromptAddButton
                  data-element-id="prompt-store-prompt-add-button"
                  data-element-key={item.id}
                  onClick={() => {
                    onSelected([item.id]);
                    setSelectedPromptIDs([]);
                  }}
                  {...tooltip(
                    CoreI18n._({
                      id: "m16xKo" /* Add */,
                    }),
                  )}
                >
                  <PlusIcon />
                </PromptStorePromptAddButton>
              )}
            </PromptTagRow>
          );
        })}
      </ResponsiveGrid>
    </ContainerBox>
  );
}
