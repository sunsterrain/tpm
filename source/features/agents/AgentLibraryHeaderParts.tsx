import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import {
  AgentsCreateMenu,
  AgentsImportJsonMenuItem,
  CreateChatacterMenu,
} from "./AgentLibraryElements.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

/** The page title with its one-line explanation. */
export function AgentLibraryHeading({ className }: { className: string }) {
  return (
    <div className={className}>
      <Heading scale="xl3" weight="bold">
        <Trans id="8Uv5e6" /* Agents */ />
      </Heading>
      <Paragraph tone="captionGray" scale="sm">
        <Trans id="AP0pC3" /* Agents are pre-built AI assistants for specific tasks. */ />
      </Paragraph>
    </div>
  );
}

interface AgentSearchInputProps {
  className: string;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
}

/** The search box; Escape clears it. */
export function AgentSearchInput({
  className,
  searchQuery,
  setSearchQuery,
}: AgentSearchInputProps) {
  return (
    <SearchInput
      containerClassName={className}
      data-element-id="search-characters"
      placeholder={CoreI18n._({
        id: "4IdIIf" /* Search AI agents... */,
      })}
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && searchQuery !== "") {
          event.preventDefault();
          setSearchQuery("");
        }
      }}
    />
  );
}

interface CreateAgentOptionsMenuProps {
  importAgentFile: MouseEventHandler<HTMLButtonElement>;
  isImportingFile: boolean;
}

/** The menu next to the create button: import an agent from a JSON file. */
export function CreateAgentOptionsMenu({
  importAgentFile,
  isImportingFile,
}: CreateAgentOptionsMenuProps) {
  return (
    <Dropdown position="relative" layout="block" joined>
      <CreateChatacterMenu data-element-id="create-chatacter" disabled={isImportingFile}>
        <ScreenReaderText>
          <Trans id="aR3Jrq" /* Open options */ />
        </ScreenReaderText>
        <ChevronDownIcon className="w-6 h-6" aria-hidden="true" />
      </CreateChatacterMenu>
      <AgentsCreateMenu data-element-id="agents-create-menu" modal={false}>
        <Stack padding="1">
          <MenuItem>
            <AgentsImportJsonMenuItem
              data-element-id="agents-import-json-menu-item"
              onClick={importAgentFile}
              disabled={isImportingFile}
            >
              {isImportingFile ? (
                CoreI18n._({
                  id: "hdsaJo" /* Importing... */,
                })
              ) : (
                <Trans id="Owtkdq" /* Import from JSON */ />
              )}
            </AgentsImportJsonMenuItem>
          </MenuItem>
        </Stack>
      </AgentsCreateMenu>
    </Dropdown>
  );
}
