import { useEffect, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { isIndexedDbAvailable } from "../../services/storage/Storage.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { Trans } from "@lingui/react";

import { CenteredTitle } from "../../shared/ui/blocks/CenteredTitle.tsx";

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
        <Trans id="Browser Storage Issue" />
      </CenteredTitle>
      <div className="my-2 text-sm">
        <Trans id="Your browser does not support the storage features required to save your chats reliably. Please follow these steps to prevent data loss:" />
      </div>
      <ol className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside">
        <li>
          <Trans
            id={"Go to <0>Settings > App Data & Storage</0> and back up your data."}
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans id="Switch to a supported browser (Chrome, Edge, Safari, etc.)." />
        </li>
        <li>
          {managed ? (
            <Trans id="Import your backup file or log in to sync your cloud data." />
          ) : (
            <Trans id="Import your backup file, or log in to sync your cloud data if you use TypingMind Cloud." />
          )}
        </li>
        <li>
          {managed ? (
            <Trans id="Contact your org admin if you need help." />
          ) : (
            <Trans
              id="Contact <0>support@typingmind.com</0> if you need help."
              components={{
                0: (
                  <a
                    data-element-id="unsupported-browser-support-email-link"
                    href="mailto:support@typingmind.com"
                    className="hover:underline text-blue-600"
                  />
                ),
              }}
            />
          )}
        </li>
      </ol>
    </AppDialog>
  );
}
