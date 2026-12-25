import { Stack } from "../../../shared/ui/Stack.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ShareArtifactLink } from "./ShareArtifactElements.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { CopyIcon } from "../../../shared/icons/CopyIcon.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";

export function ArtifactPublicLink({
  isCopied,
  copyShareURL,
  shareURL,
  showManageSharedLinks,
  openManageSharedLinks,
}) {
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
            data-element-id="share-artifact-copy-button"
            noShrink
            className="h-10"
            onClick={copyShareURL}
          >
            <CopyIcon className="w-4 h-4" width="16px" height="16px" />
            <span>
              <Trans id="he3ygx" /* Copy */ />
            </span>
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
