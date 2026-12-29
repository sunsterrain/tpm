import { Box } from "../../shared/ui/Box.tsx";
import { CloudOffIcon } from "../../shared/icons/CloudOffIcon.tsx";
import { useRef } from "react";
import { NewspaperIcon } from "../../shared/icons/NewspaperIcon.tsx";
import { NewVersionAlert } from "./NewVersionAlert.tsx";
import { Trans } from "@lingui/react";
import { MessageSkeleton } from "../chat/conversation/MessageSkeleton.tsx";
import { WorkspaceChangelogUpdateLink } from "./WorkspaceChangelogUpdateLink.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { CenteredFeedMessage } from "./ui/CenteredFeedMessage.tsx";
import { UpdateIconBadge } from "./ui/UpdateIconBadge.tsx";
import {
  NewVersionFooter,
  UpdateLinkArrow,
  UpdatesContent,
  UpdatesFooter,
  UpdatesScrollArea,
  WhatsNewSection,
  WorkspaceChangelogAllUpdatesLink,
  WorkspaceChangelogRetryButton,
} from "./WorkspaceUpdatesElements.tsx";
import type { RefObject } from "react";

interface WorkspaceUpdatesFeedProps {
  isMessageSkeletonOpen: boolean;
  hasUpdates: boolean;
  updates: any[];
  error: boolean;
  divRef: RefObject<HTMLElement | null>;
  onRetry: () => void;
}

function WorkspaceUpdatesFeed({
  isMessageSkeletonOpen,
  hasUpdates,
  updates,
  error,
  divRef,
  onRetry,
}: WorkspaceUpdatesFeedProps) {
  if (isMessageSkeletonOpen)
    return (
      <ScreenReaderText role="status">
        <Trans id="Z3FXyt" /* Loading... */ />
      </ScreenReaderText>
    );
  if (hasUpdates)
    return (
      <Box as="ol" data-element-id="workspace-changelog-update-list" space="0.5">
        {updates.map((update) => (
          <li
            data-element-id="workspace-changelog-update-item"
            data-element-key={update.id}
            key={update.id}
          >
            <WorkspaceChangelogUpdateLink update={update} />
          </li>
        ))}
      </Box>
    );
  if (error)
    return (
      <CenteredFeedMessage>
        <UpdateIconBadge>
          <CloudOffIcon size="5" aria-hidden="true" />
        </UpdateIconBadge>
        <Paragraph role="alert" mt="3" scale="sm" tone="bodyLight">
          <Trans id="V0dXB5" /* Unable to load the latest updates. */ />
        </Paragraph>
        <WorkspaceChangelogRetryButton
          data-element-id="workspace-changelog-retry-button"
          type="button"
          onClick={() => {
            divRef.current?.focus();
            onRetry();
          }}
        >
          <Trans id="6gRgw8" /* Retry */ />
        </WorkspaceChangelogRetryButton>
      </CenteredFeedMessage>
    );
  return (
    <CenteredFeedMessage>
      <UpdateIconBadge>
        <NewspaperIcon size="5" aria-hidden="true" />
      </UpdateIconBadge>
      <Paragraph mt="3" scale="sm" tone="soft">
        <Trans id="xwh17S" /* No updates yet. */ />
      </Paragraph>
    </CenteredFeedMessage>
  );
}

interface WorkspaceUpdatesProps {
  updates: any[];
  homeURL: string;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  newVersionAvailable: boolean;
}

export function WorkspaceUpdates({
  updates,
  homeURL,
  loading,
  error,
  onRetry,
  newVersionAvailable,
}: WorkspaceUpdatesProps) {
  const divRef = useRef<HTMLElement | null>(null);
  const hasUpdates = updates.length > 0;
  const isMessageSkeletonOpen = loading && !hasUpdates;
  const aElement = (
    <WorkspaceChangelogAllUpdatesLink
      data-element-id="workspace-changelog-all-updates-link"
      href={homeURL ?? undefined}
      aria-disabled={homeURL ? undefined : "true"}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Trans id="z7oe7-" /* See changelog */ />
      <UpdateLinkArrow aria-hidden="true" />
    </WorkspaceChangelogAllUpdatesLink>
  );
  return (
    <Column minHeightZero>
      <WhatsNewSection>
        <Heading scale="sm" weight="semibold" tone="strong">
          <Trans id="3ePd3I" /* What's new */ />
        </Heading>
      </WhatsNewSection>
      <UpdatesScrollArea ref={divRef} tabIndex={-1} aria-busy={isMessageSkeletonOpen}>
        <ResponsiveGrid columns={1} position="relative">
          <MessageSkeleton
            visible={isMessageSkeletonOpen}
            className={
              isMessageSkeletonOpen ? "col-start-1 row-start-1" : "absolute inset-0 overflow-hidden"
            }
          />
          <UpdatesContent opacity={isMessageSkeletonOpen ? "none" : "full"}>
            <WorkspaceUpdatesFeed
              isMessageSkeletonOpen={isMessageSkeletonOpen}
              hasUpdates={hasUpdates}
              updates={updates}
              error={error}
              divRef={divRef}
              onRetry={onRetry}
            />
          </UpdatesContent>
        </ResponsiveGrid>
      </UpdatesScrollArea>
      {newVersionAvailable ? (
        <NewVersionFooter>
          <NewVersionAlert>{aElement}</NewVersionAlert>
        </NewVersionFooter>
      ) : (
        <UpdatesFooter>{aElement}</UpdatesFooter>
      )}
    </Column>
  );
}
