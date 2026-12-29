import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Menu, MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";

import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

/** The page title with its one-line explanation. */
export function AgentLibraryHeading({ className }: { className: string }) {
  return (
    <div className={className}>
      <h2 className="text-3xl font-bold">
        <Trans id="Agents" />
      </h2>
      <p className="text-gray-500 text-sm">
        <Trans id="Agents are pre-built AI assistants for specific tasks." />
      </p>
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
      placeholder={CoreI18n._("Search AI agents...")}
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
    <Menu as="div" className="relative block -ms-px">
      <CreateChatacterMenu data-element-id="create-chatacter" disabled={isImportingFile}>
        <ScreenReaderText>
          <Trans id="Open options" />
        </ScreenReaderText>
        <ChevronDownIcon className="w-6 h-6" aria-hidden="true" />
      </CreateChatacterMenu>
      <AgentsCreateMenu data-element-id="agents-create-menu" modal={false}>
        <div className="p-1">
          <MenuItem>
            <AgentsImportJsonMenuItem
              data-element-id="agents-import-json-menu-item"
              onClick={importAgentFile}
              disabled={isImportingFile}
            >
              {isImportingFile ? CoreI18n._("Importing...") : <Trans id="Import from JSON" />}
            </AgentsImportJsonMenuItem>
          </MenuItem>
        </div>
      </AgentsCreateMenu>
    </Menu>
  );
}

function CreateChatacterMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="solid"
      className="inline-flex items-center justify-center rounded-xl gap-2 transition-colors overflow-hidden focus-visible:outline-offset-2 h-10 rounded-s-none border-s p-2.5 border-black border-opacity-40"
      {...props}
    />
  );
}

function AgentsCreateMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      className="ring-1 ring-black ring-opacity-5 absolute end-0 bg-white dark:bg-[--main-dark-popup-color] rounded-lg mt-2 z-20 origin-top-right focus:outline-none shadow-md -me-1 dark:ring-white/[15%]"
      {...props}
    />
  );
}

function AgentsImportJsonMenuItem(props: ButtonProps) {
  return (
    <Button
      className="flex items-center gap-2 text-sm px-4 py-2 whitespace-nowrap text-slate-900 dark:text-white rounded-[5px] justify-end hover:bg-slate-100 dark:hover:bg-white/20"
      {...props}
    />
  );
}
