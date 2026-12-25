import { OpenInSquareIcon } from "../../icons/OpenInSquareIcon.jsx";
import { getHostname } from "../ArtifactCardsAndSearchSources.jsx";
import { IsHttpUrl } from "../../state/IsHttpUrl.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Anchor } from "../../components/ui/Anchor.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function WebSearchSourcesList({
  sources,
  compact = false,
  emptyState = null,
}) {
  const items = (function (sourceItems) {
    const validSources = Array.isArray(sourceItems)
      ? sourceItems.filter(Boolean)
      : [];
    const sourcesByURL = {};
    for (const item of validSources) {
      const url = item?.url || "";
      if (url) {
        if (!sourcesByURL[url]) {
          sourcesByURL[url] = {
            url,
            title: item?.title,
            faviconDomain: item?.faviconDomain,
            snippets: [],
          };
        }
        if (
          item?.snippet &&
          !sourcesByURL[url].snippets.includes(item.snippet)
        ) {
          sourcesByURL[url].snippets.push(item.snippet);
        }
        if (!sourcesByURL[url].title && item?.title) {
          sourcesByURL[url].title = item.title;
        }
        if (!sourcesByURL[url].faviconDomain && item?.faviconDomain) {
          sourcesByURL[url].faviconDomain = item.faviconDomain;
        }
      }
    }
    return Object.values(sourcesByURL);
  })(sources);
  return items.length ? (
    <div
      data-element-id="web-search-sources-list"
      className={joinClassNames(
        "space-y-2",
        compact ? "" : "max-h-[60vh] overflow-auto",
      )}
    >
      {items.map((item, index) => {
        let faviconDomain;
        const url = item.url;
        const title = item.title || getHostname(url) || url;
        faviconDomain = item.faviconDomain || getHostname(url);
        const src = faviconDomain
          ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
          : "";
        const hostname = getHostname(url);
        const snippets = item.snippets;
        return (
          <div
            data-element-id="web-search-sources-item"
            data-element-key={url}
            className={joinClassNames(
              "w-full rounded-xl",
              compact
                ? "p-2 hover:bg-gray-100 dark:hover:bg-zinc-700"
                : "p-3 border border-gray-200 dark:border-zinc-800",
            )}
            key={url || index}
          >
            <Anchor
              data-element-id="web-search-sources-item-link"
              href={IsHttpUrl(url) ? url : undefined}
              target="_blank"
              rel="noreferrer"
              gap="2"
              flex
              transition="opacity"
              alignItems="start"
              noUnderline
              group
              className="hover:opacity-80"
            >
              <Stack
                layout="row"
                align="center"
                justify="center"
                rounded="lg"
                overflow="hidden"
                fixedSize
                className={
                  compact
                    ? "w-5 h-5"
                    : "w-9 h-9 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800"
                }
              >
                {src ? (
                  <img
                    src={src}
                    alt={""}
                    className={compact ? "w-4 h-4" : "w-5 h-5"}
                    loading="lazy"
                  />
                ) : (
                  <Text box={compact ? "4" : "5"} />
                )}
              </Stack>
              <Stack minZero grow>
                <Box
                  tone="grayStrong"
                  textSize="sm"
                  weight="medium"
                  truncate
                  className={compact ? "" : "font-semibold"}
                >
                  {title}
                </Box>
                <Box tone="grayMuted" textSize="xs" truncate>
                  {hostname || url}
                </Box>
              </Stack>
              {compact ? null : (
                <Box
                  mt="0.5"
                  tone="grayFaint"
                  transition="opacity"
                  ms="auto"
                  opacity="none"
                  fixedSize
                  className="group-hover:opacity-100 dark:text-gray-500"
                >
                  <OpenInSquareIcon className="w-4 h-4" />
                </Box>
              )}
            </Anchor>
            {snippets.length > 0 ? (
              <Box
                space="1"
                mt="2"
                className={compact ? "ps-7" : "ps-12 space-y-2"}
              >
                {snippets.map((snippet, index) => (
                  <Box
                    tone="grayLight"
                    rounded="lg"
                    textSize="xs"
                    className={
                      compact
                        ? "line-clamp-2"
                        : "p-2 bg-gray-50 dark:bg-zinc-900/50"
                    }
                    key={index}
                  >
                    {snippet}
                  </Box>
                ))}
              </Box>
            ) : null}
          </div>
        );
      })}
    </div>
  ) : (
    emptyState
  );
}
