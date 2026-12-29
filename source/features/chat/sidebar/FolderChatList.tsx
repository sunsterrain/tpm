import { LazyRenderContainer } from "../../../shared/ui/LazyRenderContainer.tsx";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { Trans } from "@lingui/react";
import { DraggableItem } from "./DraggableItem.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ShowMoreChatsButton } from "../ui/ShowMoreChatsButton.tsx";
import type { Chat } from "../../../shared/types";
import type { MouseEventHandler, ReactNode } from "react";

const FIRST_PAGE_LAST_INDEX = 19;
const PAGE_SIZE = 20;

interface ShowMoreChatsRowProps {
  depth: number;
  folderID: string;
  elementID: string;
  isAlwaysDark: boolean;
  count: number;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

const ShowMoreChatsRow = ({
  depth,
  folderID,
  elementID,
  isAlwaysDark,
  count,
  onClick,
}: ShowMoreChatsRowProps) => (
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
      isAlwaysDark={isAlwaysDark}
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

interface FolderChatListProps {
  folderID: string;
  depth: number;
  chats: Chat[];
  visibleRange: any;
  setVisibleRangeByFolder: (value: (previousRecord: any) => any) => void;
  isSearchActive: boolean;
  isAlwaysDark: boolean;
  compact: boolean;
  renderChat: (chat: Chat) => ReactNode;
}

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
}: FolderChatListProps) => {
  const lastIndex = chats.length - 1;
  const end = visibleRange?.end || FIRST_PAGE_LAST_INDEX;
  const updateVisibleRange = (getChanges: (previousRange: any) => any) =>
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
