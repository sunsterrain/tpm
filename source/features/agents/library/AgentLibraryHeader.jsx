import {
  CharacterListHeader,
  StickyAgentHeaderMobileSection,
  LibraryActionsRow,
  LibraryToolbarRow,
} from "../AgentLibraryElements.jsx";
import {
  AgentLibraryHeading,
  AgentSearchInput,
  CreateAgentOptionsMenu,
} from "../AgentLibraryHeaderParts.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { WideSolidButton } from "../ui/WideSolidButton.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { MobileCategoryNavigation } from "../MobileCategoryNavigation.jsx";

/** Heading, search and buttons of the agent library, for wide and for narrow screens. */
export function AgentLibraryHeader({
  searchQuery,
  setSearchQuery,
  canCreateCharacters,
  setShowAddCharacter,
  importAgentFile,
  isImportingFile,
  canUseDefaultCharacters,
  setIsAgentsStoreDialogOpen,
  mustSignIn,
  showAgents,
  filteredAgents,
  scrollToCategory,
  selectedCategory,
}) {
  return (
    <>
      <CharacterListHeader data-element-id="character-list-header">
        <AgentLibraryHeading className="space-y-1" />
        <Row gap="2" align="none">
          <AgentSearchInput
            className="relative w-full"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {canCreateCharacters ? (
            <Row antialiased rounded="xl" justify="start">
              <WideSolidButton
                data-element-id="create-chatacter"
                onClick={() => setShowAddCharacter(true)}
              >
                <Trans id="1DAtaq" /* Create AI agent */ />
              </WideSolidButton>
              <CreateAgentOptionsMenu
                importAgentFile={importAgentFile}
                isImportingFile={isImportingFile}
              />
            </Row>
          ) : null}
          {canUseDefaultCharacters ? (
            <ThemedButton
              data-element-id="agents-browse-button"
              onClick={() => setIsAgentsStoreDialogOpen(true)}
              type="button"
              theme="slate"
            >
              <Text nowrap>
                <Trans id="kxIENU" /* Browse agents */ />
              </Text>
            </ThemedButton>
          ) : null}
        </Row>
      </CharacterListHeader>
      <AgentLibraryHeading className="block lg:hidden px-6 pt-4 space-y-1" />
      <StickyAgentHeaderMobileSection data-element-id="sticky-agent-header-mobile">
        <SplitRow gap="2" wrapItems align="none">
          <AgentSearchInput
            className="relative grow w-full"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {canCreateCharacters || canUseDefaultCharacters ? (
            <LibraryActionsRow>
              {canCreateCharacters ? (
                <LibraryToolbarRow>
                  <WideSolidButton
                    data-element-id="create-chatacter"
                    onClick={() => setShowAddCharacter(true)}
                    fullWidth
                    alignSelf="stretch"
                    growWide
                  >
                    <span>
                      <Trans id="1DAtaq" /* Create AI agent */ />
                    </span>
                  </WideSolidButton>
                  <CreateAgentOptionsMenu
                    importAgentFile={importAgentFile}
                    isImportingFile={isImportingFile}
                  />
                </LibraryToolbarRow>
              ) : null}
              {canUseDefaultCharacters ? (
                <ThemedButton
                  data-element-id="agents-browse-button"
                  onClick={() => setIsAgentsStoreDialogOpen(true)}
                  type="button"
                  theme="slate"
                >
                  <Text nowrap>
                    <Trans id="kxIENU" /* Browse agents */ />
                  </Text>
                </ThemedButton>
              ) : null}
            </LibraryActionsRow>
          ) : null}
        </SplitRow>
        {mustSignIn || !showAgents ? null : (
          <MobileCategoryNavigation
            items={filteredAgents}
            onClick={scrollToCategory}
            selectedCategory={selectedCategory}
          />
        )}
      </StickyAgentHeaderMobileSection>
    </>
  );
}
