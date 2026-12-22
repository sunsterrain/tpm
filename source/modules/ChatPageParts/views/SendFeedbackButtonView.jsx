import * as React from "react";
import { Button } from "../../components/ui/Button.jsx";
import { FeedbackIcon, AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function SendFeedbackButtonView({
  link: link2 = "mailto:feedback@typingmind.com",
}) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <Button
        data-element-id="send-feedback-button"
        onClick={() => setIsOpen(true)}
        type="button"
        variant="glass"
        rounded="md"
        layout="rowStart"
        gap="2"
        fullWidth
        transition="colors"
        padding="md"
        align="start"
        cursor="default"
      >
        <FeedbackIcon className="h-4 w-4" aria-hidden="true" />
        <span>
          <Trans id="PDCXEl" />
        </span>
      </Button>
      <AppDialog
        data-element-id="feedback-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Stack textAlign="center">
          <Text as="h2" scale="xl" weight="semibold" layout="center">
            <Trans id="PDCXEl" />
          </Text>
          <Text as="p" my="4">
            <Trans id="OZbbiL" />
          </Text>
          <Text as="p" my="4">
            <TextLink
              data-element-id="feedback-link"
              href={link2}
              variant="linkPlain"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link2.startsWith("mailto:") ? link2.slice(7) : link2}
            </TextLink>
          </Text>
        </Stack>
      </AppDialog>
    </div>
  );
}
