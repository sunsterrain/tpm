import { CloudOffIcon } from "../../shared/icons/CloudOffAndGridIcons.jsx";
import { useRef } from "react";
import { NewspaperIcon } from "../../shared/icons/NewspaperIcon.jsx";
import { NewVersionAlert } from "./NewVersionAlert.jsx";
import { Trans } from "@lingui/react";
import { MessageSkeleton } from "../chat/conversation/MessageSkeleton.jsx";
import { WorkspaceChangelogUpdateLink } from "./WorkspaceChangelogUpdateLink.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { CenteredFeedMessage } from "../../shared/ui/layout/CenteredFeedMessage.jsx";
import { UpdateIconBadge } from "../../shared/ui/layout/UpdateIconBadge.jsx";
import {
  NewVersionFooter,
  UpdateLinkArrow,
  UpdatesContent,
  UpdatesFooter,
  UpdatesScrollArea,
  WhatsNewSection,
  WorkspaceChangelogAllUpdatesLink,
  WorkspaceChangelogRetryButton,
} from "./WorkspaceUpdatesElements.jsx";

export function WorkspaceUpdates({
  updates,
  homeURL,
  loading,
  error,
  onRetry,
  newVersionAvailable,
}) {
  const divRef = useRef(null);
  const matches = updates.length > 0;
  const isMessageSkeletonOpen = loading && !matches;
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
      <UpdatesScrollArea
        ref={divRef}
        tabIndex={-1}
        aria-busy={isMessageSkeletonOpen}
      >
        <ResponsiveGrid columns={1} position="relative">
          <MessageSkeleton
            visible={isMessageSkeletonOpen}
            className={
              isMessageSkeletonOpen
                ? "col-start-1 row-start-1"
                : "absolute inset-0 overflow-hidden"
            }
          />
          <UpdatesContent opacity={isMessageSkeletonOpen ? "none" : "full"}>
            {isMessageSkeletonOpen ? (
              <ScreenReaderText role="status">
                <Trans id="Z3FXyt" /* Loading... */ />
              </ScreenReaderText>
            ) : matches ? (
              <ol
                data-element-id="workspace-changelog-update-list"
                className="space-y-0.5"
              >
                {updates.map((update) => (
                  <li
                    data-element-id="workspace-changelog-update-item"
                    data-element-key={update.id}
                    key={update.id}
                  >
                    <WorkspaceChangelogUpdateLink update={update} />
                  </li>
                ))}
              </ol>
            ) : error ? (
              <CenteredFeedMessage>
                <UpdateIconBadge>
                  <CloudOffIcon className="h-5 w-5" aria-hidden="true" />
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
            ) : (
              <CenteredFeedMessage>
                <UpdateIconBadge>
                  <NewspaperIcon className="h-5 w-5" aria-hidden="true" />
                </UpdateIconBadge>
                <Paragraph mt="3" scale="sm" tone="soft">
                  <Trans id="xwh17S" /* No updates yet. */ />
                </Paragraph>
              </CenteredFeedMessage>
            )}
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
