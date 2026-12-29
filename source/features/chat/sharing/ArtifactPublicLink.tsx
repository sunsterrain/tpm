import { Stack } from "../../../shared/ui/Stack.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ShareArtifactLink } from "./ShareArtifactElements.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { CopyIcon } from "../../../shared/icons/CopyIcon.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface ArtifactPublicLinkProps {
  isCopied: boolean;
  copyShareURL: (event: MouseEvent<any>) => void;
  shareURL: string;
  showManageSharedLinks: boolean;
  openManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
}

export function ArtifactPublicLink({
  isCopied,
  copyShareURL,
  shareURL,
  showManageSharedLinks,
  openManageSharedLinks,
}: ArtifactPublicLinkProps) {
  return (
    <Stack space="4">
      <div>
        <SplitRow mb="1.5">
          <FieldLabel scale="sm" weight="medium">
            <Trans id="UmPgGd" /* Public link */ />
          </FieldLabel>
          {isCopied ? (
            <Text scale="xs" tone="success" className="dark:text-green-400">
              <Trans id="6V3Ea3" /* Copied */ />
            </Text>
          ) : null}
        </SplitRow>
        <Row gap="2" align="none">
          <ShareArtifactLink
            data-element-id="share-artifact-link-input"
            onClick={copyShareURL}
            value={shareURL}
            readOnly={true}
          />
          <ThemedButton
            icon={<CopyIcon size="4" width="16px" height="16px" />}
            data-element-id="share-artifact-copy-button"
            noShrink
            className="h-10"
            onClick={copyShareURL}
          >
            <Trans id="he3ygx" /* Copy */ />
          </ThemedButton>
        </Row>
      </div>
      {showManageSharedLinks ? (
        <Paragraph scale="sm" tone="grayMuted">
          <Trans
            id="n6LZjg"
            /* Remove this share later in <0>Manage Shared Links</0>. */ components={{
              0: (
                <LinkButton
                  data-element-id="share-artifact-manage-shared-links-button"
                  type="button"
                  onClick={openManageSharedLinks}
                  weight="semibold"
                />
              ),
            }}
          />
        </Paragraph>
      ) : null}
    </Stack>
  );
}
