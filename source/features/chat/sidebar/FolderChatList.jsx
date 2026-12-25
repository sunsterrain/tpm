import { LazyRenderContainer } from "../../../shared/ui/LazyRenderContainer.jsx";
import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { Trans } from "@lingui/react";
import { DraggableItem } from "./DraggableItem.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ShowMoreChatsButton } from "../ui/ShowMoreChatsButton.jsx";

const FIRST_PAGE_LAST_INDEX = 19;
const PAGE_SIZE = 20;

const ShowMoreChatsRow = ({ depth, folderID, elementID, isAlwaysDark, count, onClick }) => (
  <Stack
    position="relative"
    padding="2"
    style={{
      paddingInlineStart: `calc(${16 * depth}px)`,
    }}
  >
    <FolderDepthLines depth={depth} />
    <ShowMoreChatsButton
      data-element-id={elementID}
      data-element-key={folderID}
      onClick={onClick}
      className={
        isAlwaysDark
          ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
          : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90"
      }
    >
      <Trans
        id="d4CyQZ"
        /* Show more chats ({0}) */ values={{
          0: count,
        }}
      />
    </ShowMoreChatsButton>
  </Stack>
);

// The chats of one folder (or of ROOT), a page at a time, with buttons to show the ones before and after.
export const FolderChatList = ({
  folderID,
  depth,
  chats,
  visibleRange,
  setVisibleRangeByFolder,
  isSearchActive,
  isAlwaysDark,
  compact,
  renderChat,
}) => {
  const lastIndex = chats.length - 1;
  const end = visibleRange?.end || FIRST_PAGE_LAST_INDEX;
  const updateVisibleRange = (getChanges) =>
    setVisibleRangeByFolder((previousRecord) => ({
      ...previousRecord,
      [folderID]: {
        ...previousRecord[folderID],
        ...getChanges(previousRecord[folderID]),
      },
    }));
  return (
    <>
      {visibleRange?.start && !isSearchActive ? (
        <ShowMoreChatsRow
          depth={depth}
          folderID={folderID}
          elementID="sidebar-show-earlier-chats-button"
          isAlwaysDark={isAlwaysDark}
          count={visibleRange.start}
          onClick={() =>
            updateVisibleRange((previousRange) => ({
              start: Math.max(0, (previousRange?.start || 0) - PAGE_SIZE),
            }))
          }
        />
      ) : null}
      {chats
        .slice(isSearchActive ? 0 : visibleRange?.start || 0, visibleRange?.end + 1 || PAGE_SIZE)
        .map((chat, index) => (
          <DraggableItem
            id={chat.id}
            data={{
              chat,
              depth,
              container: folderID,
            }}
            key={chat.id}
          >
            <LazyRenderContainer
              className="flex"
              minHeight={compact ? 36 : 56}
              initialInView={index < 10}
              key={chat.id}
            >
              {renderChat(chat)}
            </LazyRenderContainer>
          </DraggableItem>
        ))}
      {end < lastIndex ? (
        <ShowMoreChatsRow
          depth={depth}
          folderID={folderID}
          elementID="sidebar-show-more-chats-button"
          isAlwaysDark={isAlwaysDark}
          count={lastIndex - end}
          onClick={() => updateVisibleRange(() => ({ end: Math.min(end + PAGE_SIZE, lastIndex) }))}
        />
      ) : null}
    </>
  );
};
