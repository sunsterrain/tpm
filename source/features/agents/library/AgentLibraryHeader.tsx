import type { ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";

import {
  AgentLibraryHeading,
  AgentSearchInput,
  CreateAgentOptionsMenu,
} from "../AgentLibraryHeaderParts.tsx";

import { WideSolidButton } from "../ui/WideSolidButton.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

import { MobileCategoryNavigation } from "../MobileCategoryNavigation.tsx";

interface AgentLibraryHeaderProps {
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  canCreateCharacters: boolean;
  setShowAddCharacter: Dispatch<SetStateAction<boolean>>;
  importAgentFile: MouseEventHandler<HTMLButtonElement>;
  isImportingFile: boolean;
  canUseDefaultCharacters: boolean;
  setIsAgentsStoreDialogOpen: Dispatch<SetStateAction<boolean>>;
  mustSignIn: boolean;
  showAgents: boolean;
  filteredAgents: any[];
  scrollToCategory: (selectedCategory: string) => void;
  selectedCategory: string;
}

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
}: AgentLibraryHeaderProps) {
  return (
    <>
      <CharacterListHeader data-element-id="character-list-header">
        <AgentLibraryHeading className="space-y-1" />
        <div className="flex gap-2">
          <AgentSearchInput
            className="relative w-full"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {canCreateCharacters ? (
            <div className="flex items-center antialiased rounded-xl justify-start">
              <WideSolidButton
                data-element-id="create-chatacter"
                onClick={() => setShowAddCharacter(true)}
              >
                <Trans id="Create AI agent" />
              </WideSolidButton>
              <CreateAgentOptionsMenu
                importAgentFile={importAgentFile}
                isImportingFile={isImportingFile}
              />
            </div>
          ) : null}
          {canUseDefaultCharacters ? (
            <ThemedButton
              data-element-id="agents-browse-button"
              onClick={() => setIsAgentsStoreDialogOpen(true)}
              type="button"
              theme="slate"
            >
              <span className="whitespace-nowrap">
                <Trans id="Browse agents" />
              </span>
            </ThemedButton>
          ) : null}
        </div>
      </CharacterListHeader>
      <AgentLibraryHeading className="block lg:hidden px-6 pt-4 space-y-1" />
      <StickyAgentHeaderMobileSection data-element-id="sticky-agent-header-mobile">
        <div className="flex justify-between gap-2 flex-wrap">
          <AgentSearchInput
            className="relative grow w-full"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          {canCreateCharacters || canUseDefaultCharacters ? (
            <div className="flex justify-end gap-2 flex-1">
              {canCreateCharacters ? (
                <div className="flex items-center antialiased rounded-xl justify-start w-full sm:w-fit">
                  <WideSolidButton
                    data-element-id="create-chatacter"
                    onClick={() => setShowAddCharacter(true)}
                    className="w-full self-stretch flex-grow"
                  >
                    <span>
                      <Trans id="Create AI agent" />
                    </span>
                  </WideSolidButton>
                  <CreateAgentOptionsMenu
                    importAgentFile={importAgentFile}
                    isImportingFile={isImportingFile}
                  />
                </div>
              ) : null}
              {canUseDefaultCharacters ? (
                <ThemedButton
                  data-element-id="agents-browse-button"
                  onClick={() => setIsAgentsStoreDialogOpen(true)}
                  type="button"
                  theme="slate"
                >
                  <span className="whitespace-nowrap">
                    <Trans id="Browse agents" />
                  </span>
                </ThemedButton>
              ) : null}
            </div>
          ) : null}
        </div>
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

function CharacterListHeader(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-white dark:bg-[--main-dark-color] items-center justify-between gap-5 px-6 py-4 hidden z-10 top-0 lg:flex lg:sticky"
      {...props}
    />
  );
}

function StickyAgentHeaderMobileSection(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-white dark:bg-[--main-dark-color] block space-y-2 w-full sticky lg:py-4 pb-1.5 pt-4 px-6 z-10 top-0 lg:hidden"
      {...props}
    />
  );
}
