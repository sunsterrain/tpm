import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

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
    <div className="text-center my-4">
      <div className="text-xs font-semibold my-2">
        <Trans id="Search on the internet:" />
      </div>
      <div className="flex items-start justify-center flex-wrap gap-2 px-4">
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
      </div>
    </div>
  );
}

function ChatSearchKeywordButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-full px-3 py-2 text-xs border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2 dark:border-gray-500 dark:hover:bg-zinc-700"
      {...props}
    />
  );
}
