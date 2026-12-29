import { Stack } from "../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { ConversationActionsRow, ChatSearchKeywordButton } from "./ConversationBodyElements.tsx";
import { GoogleSearchIcon } from "../../plugins/GoogleSearchIcon.tsx";
import { DuckDuckGoSearchIcon } from "../../plugins/DuckDuckGoSearchIcon.tsx";
import { BingSearchIcon } from "../../plugins/BingSearchIcon.tsx";
import { BraveSearchIcon } from "../../plugins/BraveSearchIcon.tsx";
import { FallbackSearchIcon } from "../../plugins/FallbackSearchIcon.tsx";
import type { Message } from "../../../shared/types";
import type { Key } from "react";

function SearchEngineIcon({ searchEngine }: { searchEngine: string }) {
  if (searchEngine === "google") return <GoogleSearchIcon className="w-4 h-4" />;
  if (searchEngine === "ddg") return <DuckDuckGoSearchIcon className="w-4 h-4" />;
  if (searchEngine === "bing") return <BingSearchIcon className="w-4 h-4" />;
  if (searchEngine === "brave") return <BraveSearchIcon className="w-4 h-4" />;
  return <FallbackSearchIcon className="w-4 h-4" />;
}

function getSearchEngineURL(searchEngine: string) {
  if (searchEngine === "ddg") return "https://duckduckgo.com";
  if (searchEngine === "bing") return "https://www.bing.com/search";
  if (searchEngine === "brave") return "https://search.brave.com/search";
  if (searchEngine === "google") return "https://www.google.com/search";
  return searchEngine;
}

/** Links that search the web for the keywords of the last reply. */
export function SearchKeywordList({
  messages,
  searchEngine,
}: {
  messages: Message[];
  searchEngine: string;
}) {
  return (
    <Stack textAlign="center" my="4">
      <Stack textSize="xs" weight="semibold" my="2">
        <Trans id="50DcYA" /* Search on the internet: */ />
      </Stack>
      <ConversationActionsRow>
        {messages[messages.length - 1]?.keywords?.map((keyword: string, index: Key) => (
          <ChatSearchKeywordButton
            icon={<SearchEngineIcon searchEngine={searchEngine} />}
            data-element-id="chat-search-keyword-button"
            data-element-key={keyword}
            onClick={(event) => {
              const parsedURL = new URL(getSearchEngineURL(searchEngine));
              parsedURL.searchParams.append("q", keyword);
              const screenX = event.screenX;
              const screenY = event.screenY;
              window.open(
                parsedURL,
                "_blank",
                `width=800,height=600,left=${screenX},top=${screenY}`,
              );
            }}
            key={index}
          >
            {keyword}
          </ChatSearchKeywordButton>
        ))}
      </ConversationActionsRow>
    </Stack>
  );
}
