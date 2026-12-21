import { IS_TYPINGMIND_MAC_APP } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
import { format } from "date-fns";
export async function chatWorkspaceCallback5(
  { chatStoreRef, serverHostConfig },
  value,
) {
  let value3 = {
    data: {
      chats: await chatStoreRef.current.getChatsByIDs(value),
    },
  };
  if (IS_TYPINGMIND_MAC_APP) {
    let value4 = i18n._({
      id: "N1xAiY",
    });
    try {
      toast((value5) => (
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="2"
          weight="semibold"
          className="text-red-500"
        >
          <Text as="span" scale="sm">
            <Trans id="p6dT0Z" />
          </Text>
          <Button
            data-element-id="export-copy-json-button"
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
            wrap="nowrap"
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(value3));
              toast.dismiss(value5.id);
              toast.success(value4);
            }}
          >
            <Trans id="kjMqSj" />
          </Button>
        </Stack>
      ));
    } catch (error) {
      toast.error(
        i18n._({
          id: "txJZaW",
        }),
      );
    }
  } else {
    let date = new Date(),
      text4 =
        serverHostConfig?.displayBrand === "TypingMind" ||
        serverHostConfig?.displayBrand === "Typing Mind"
          ? "_typingmind"
          : serverHostConfig?.subdomain
            ? "_" + serverHostConfig?.subdomain
            : "",
      text5 = `${format(date, "yyyyMMdd_HHmmss")}${text4}_chats.json`,
      blob = new Blob([JSON.stringify(value3)], {
        type: "application/json",
      }),
      objectUrl = URL.createObjectURL(blob),
      element = document.createElement("a");
    element.setAttribute("href", objectUrl);
    element.setAttribute("download", text5);
    document.body.appendChild(element);
    element.click();
    element.remove();
    URL.revokeObjectURL(objectUrl);
  }
}
