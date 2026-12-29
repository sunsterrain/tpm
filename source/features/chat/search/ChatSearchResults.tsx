import type { Chat, Agent, Prompt } from "../../../shared/types";

import { Trans } from "@lingui/react";

import { ResultGroup } from "../ui/ResultGroup.tsx";
import { SearchResultOption } from "../ui/SearchResultOption.tsx";
import { TitleWithDescription } from "../ui/TitleWithDescription.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import type { ReactNode } from "react";

interface LibraryResultGroupProps {
  title: ReactNode;
  elementId: string;
  type: string;
  items: Prompt[] | Agent[];
  highlighted: Record<string, any>;
}

/** Matching prompts or agents, with the matched text highlighted. */
function LibraryResultGroup({
  title,
  elementId,
  type,
  items,
  highlighted,
}: LibraryResultGroupProps) {
  return (
    <ResultGroup title={title}>
      {items.map((item) => (
        <div key={item.id}>
          <SearchResultOption
            data-element-id={elementId}
            data-element-key={item.id}
            as="div"
            value={{ ...item, type }}
          >
            <TitleWithDescription
              title={highlighted[item.id]?.title || item.title}
              description={highlighted[item.id]?.description || item.description?.substring(0, 50)}
            />
          </SearchResultOption>
        </div>
      ))}
    </ResultGroup>
  );
}

interface ChatSearchResultsProps {
  searchText: string;
  chatResults: { filteredChats: Chat[]; highlighted: Record<string, any> };
  libraryResults: { prompts: Prompt[]; characters: Agent[]; highlighted: Record<string, any> };
  matchingChats: Chat[];
}

export function ChatSearchResults({
  searchText,
  chatResults,
  libraryResults,
  matchingChats,
}: ChatSearchResultsProps) {
  return (
    <div className="mt-2 h-[300px]">
      {searchText.length < 2 ? (
        <p className="text-center text-slate-500 dark:text-slate-400">
          <Trans id="Type 2 or more characters to search..." />
        </p>
      ) : chatResults.filteredChats?.length ||
        libraryResults.prompts?.length ||
        libraryResults.characters?.length ||
        matchingChats.length ? (
        <div className="space-y-4">
          {matchingChats.length > 0 && (
            <ResultGroup title={<Trans id="Models" />}>
              {matchingChats.map((item) => (
                <div key={item.id}>
                  <SearchResultOption
                    data-element-id="search-model-option"
                    data-element-key={item.id}
                    as="div"
                    value={item}
                  >
                    <TitleWithDescription
                      title={CoreI18n._("Switch to {0}", {
                        0: item.title,
                      })}
                    />
                  </SearchResultOption>
                </div>
              ))}
            </ResultGroup>
          )}
          {libraryResults.prompts?.length > 0 && (
            <LibraryResultGroup
              title={<Trans id="Prompts" />}
              elementId="search-prompt-option"
              type="prompt"
              items={libraryResults.prompts}
              highlighted={libraryResults.highlighted}
            />
          )}
          {libraryResults.characters?.length > 0 && (
            <LibraryResultGroup
              title={<Trans id="AI Agents" />}
              elementId="search-agent-option"
              type="character"
              items={libraryResults.characters}
              highlighted={libraryResults.highlighted}
            />
          )}
          {chatResults.filteredChats?.length > 0 && (
            <ResultGroup title={<Trans id="Chats" />}>
              {chatResults.filteredChats.map((chat) => (
                <div key={chat.id}>
                  <SearchResultOption
                    data-element-id="search-chat-option"
                    data-element-key={chat.id}
                    as="div"
                    value={chat}
                  >
                    <TitleWithDescription
                      title={
                        chatResults.highlighted[chat.id]?.title ||
                        chat.title ||
                        CoreI18n._("New Chat")
                      }
                      description={
                        chatResults.highlighted[chat.id]?.preview || chat.preview?.substring(0, 50)
                      }
                    />
                  </SearchResultOption>
                </div>
              ))}
            </ResultGroup>
          )}
        </div>
      ) : (
        <p className="text-center text-slate-500 dark:text-slate-400">
          <Trans id="Nothing found" />
        </p>
      )}
    </div>
  );
}
