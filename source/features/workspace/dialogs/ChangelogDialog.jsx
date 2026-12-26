import { Box } from "../../../shared/ui/Box.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ChangelogSection } from "../WorkspaceLayoutElements.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { TextLink } from "../../../shared/ui/TextLink.jsx";

/** What's new in the app. */
export function ChangelogDialog({ isChangelogOpen, setIsChangelogOpen }) {
  return (
    <AppDialog
      data-element-id="changelog-dialog"
      size="xl"
      open={isChangelogOpen}
      setOpen={setIsChangelogOpen}
    >
      <Stack mb="4" textAlign="center">
        <ChangelogSection>
          <Trans id="CWe7wB" /* Changelog */ />
        </ChangelogSection>
        <Text as="div" scale="sm" tone="captionGray">
          <Trans id="5sQUqJ" /* New features, improvements, and bug fixes. */ />
        </Text>
      </Stack>
      <Stack textAlign="end" mb="2">
        <TextLink
          data-element-id="changelog-full-page-link"
          target="_blank"
          rel="noreferrer"
          href="https://www.typingmind.com/changelog"
          variant="link"
        >
          <Trans id="wc9o2P" /* Open Full Page → */ />
        </TextLink>
      </Stack>
      {isChangelogOpen ? (
        <Box
          as="iframe"
          src="https://www.typingmind.com/changelog"
          style={{
            height: 600,
          }}
          fullWidth
        />
      ) : null}
    </AppDialog>
  );
}
