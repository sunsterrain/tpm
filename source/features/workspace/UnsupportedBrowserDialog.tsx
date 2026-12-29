import { useEffect, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { isIndexedDbAvailable } from "../../services/storage/Storage.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CenteredTitle } from "../../shared/ui/blocks/CenteredTitle.tsx";
import type { ComponentProps } from "react";

function BrowserInstructionList(props: ComponentProps<"ol">) {
  return (
    <ol
      className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside"
      {...props}
    />
  );
}

export function UnsupportedBrowserDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const serverHostConfig = useServerHostConfig();
  const managed = serverHostConfig?.managed;
  useEffect(() => {
    let isMounted = true;
    (async () => {
      const canUseIndexedDb = await isIndexedDbAvailable();
      if (isMounted && !canUseIndexedDb) {
        setIsOpen(true);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <AppDialog
      data-element-id="unsupported-browser-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      size="lg"
      showCloseButton={true}
    >
      <CenteredTitle>
        <Trans id="R5Gu8_" /* Browser Storage Issue */ />
      </CenteredTitle>
      <Stack my="2" textSize="sm">
        <Trans
          id="XsE9yb" /* Your browser does not support the storage features required to save your chats reliably. P... */
        />
      </Stack>
      <BrowserInstructionList>
        <li>
          <Trans
            id="qcA9Pi"
            /* Go to <0>Settings > App Data & Storage</0> and back up your data. */ components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans id="ru9KKl" /* Switch to a supported browser (Chrome, Edge, Safari, etc.). */ />
        </li>
        <li>
          {managed ? (
            <Trans id="TXFHfk" /* Import your backup file or log in to sync your cloud data. */ />
          ) : (
            <Trans
              id="b2RF6I" /* Import your backup file, or log in to sync your cloud data if you use TypingMind Cloud. */
            />
          )}
        </li>
        <li>
          {managed ? (
            <Trans id="HcUUHG" /* Contact your org admin if you need help. */ />
          ) : (
            <Trans
              id="jEEvA9"
              /* Contact <0>support@typingmind.com</0> if you need help. */ components={{
                0: (
                  <TextLink
                    data-element-id="unsupported-browser-support-email-link"
                    href="mailto:support@typingmind.com"
                    variant="linkPlain"
                  />
                ),
              }}
            />
          )}
        </li>
      </BrowserInstructionList>
    </AppDialog>
  );
}
