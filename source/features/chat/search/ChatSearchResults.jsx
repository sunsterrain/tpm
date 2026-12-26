import { Box } from "../../../shared/ui/Box.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ResultGroup } from "../ui/ResultGroup.jsx";
import { SearchResultOption } from "../ui/SearchResultOption.jsx";
import { TitleWithDescription } from "../ui/TitleWithDescription.jsx";
import { i18n as CoreI18n } from "@lingui/core";

/** Matching prompts or agents, with the matched text highlighted. */
function LibraryResultGroup({ title, elementId, type, items, highlighted }) {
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

export function ChatSearchResults({ searchText, chatResults, libraryResults, matchingChats }) {
  return (
    <Box mt="2" h="300px">
      {searchText.length < 2 ? (
        <Paragraph layout="center" tone="soft">
          <Trans id="4elSI1" /* Type 2 or more characters to search... */ />
        </Paragraph>
      ) : chatResults.filteredChats?.length ||
        libraryResults.prompts?.length ||
        libraryResults.characters?.length ||
        matchingChats.length ? (
        <Stack space="4">
          {matchingChats.length > 0 && (
            <ResultGroup title={<Trans id="__nm2_" /* Models */ />}>
              {matchingChats.map((item) => (
                <div key={item.id}>
                  <SearchResultOption
                    data-element-id="search-model-option"
                    data-element-key={item.id}
                    as="div"
                    value={item}
                  >
                    <TitleWithDescription
                      title={CoreI18n._({
                        id: "1-P9RR" /* Switch to {0} */,
                        values: {
                          0: item.title,
                        },
                      })}
                    />
                  </SearchResultOption>
                </div>
              ))}
            </ResultGroup>
          )}
          {libraryResults.prompts?.length > 0 && (
            <LibraryResultGroup
              title={<Trans id="Qmr3jO" /* Prompts */ />}
              elementId="search-prompt-option"
              type="prompt"
              items={libraryResults.prompts}
              highlighted={libraryResults.highlighted}
            />
          )}
          {libraryResults.characters?.length > 0 && (
            <LibraryResultGroup
              title={<Trans id="uHkL3b" /* AI Agents */ />}
              elementId="search-agent-option"
              type="character"
              items={libraryResults.characters}
              highlighted={libraryResults.highlighted}
            />
          )}
          {chatResults.filteredChats?.length > 0 && (
            <ResultGroup title={<Trans id="8Q-lLG" /* Chats */ />}>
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
                        CoreI18n._({
                          id: "q2-WzE" /* New Chat */,
                        })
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
        </Stack>
      ) : (
        <Paragraph layout="center" tone="soft">
          <Trans id="ow3fug" /* Nothing found */ />
        </Paragraph>
      )}
    </Box>
  );
}
