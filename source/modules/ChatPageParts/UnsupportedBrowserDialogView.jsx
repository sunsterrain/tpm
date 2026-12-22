import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { isIndexedDbAvailable } from "../Storage.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
export function UnsupportedBrowserDialogView() {
  let [isOpen, setIsOpen] = React.useState(false),
    serverHostConfig = useServerHostConfig(),
    managed = serverHostConfig?.managed;
  React.useEffect(() => {
    let flag = true;
    (async () => {
      let isIndexedDbAvailableResult = await isIndexedDbAvailable();
      flag && !isIndexedDbAvailableResult && setIsOpen(true);
    })();
    return () => {
      flag = false;
    };
  }, []);
  return (
    <AppDialog
      data-element-id="unsupported-browser-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      wide={true}
      showCloseButton={true}
    >
      <Text
        as="h2"
        className="text-center"
        scale="xl"
        weight="bold"
        layout="row"
        extraClassName="justify-center space-x-2"
      >
        <span>
          <Trans id="R5Gu8_" />
        </span>
      </Text>
      <Stack my="2" textSize="sm">
        <Trans id="XsE9yb" />
      </Stack>
      <ol className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside">
        <li>
          <Trans
            id="qcA9Pi"
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans id="ru9KKl" />
        </li>
        <li>{managed ? <Trans id="TXFHfk" /> : <Trans id="b2RF6I" />}</li>
        <li>
          {managed ? (
            <Trans id="HcUUHG" />
          ) : (
            <Trans
              id="jEEvA9"
              components={{
                0: (
                  <TextLink
                    data-element-id="unsupported-browser-support-email-link"
                    href="mailto:support@typingmind.com"
                    className="text-blue-600"
                    variant="hoverUnderline"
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
