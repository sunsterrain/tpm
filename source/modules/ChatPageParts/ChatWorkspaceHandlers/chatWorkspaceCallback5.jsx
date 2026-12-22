import { IS_TYPINGMIND_MAC_APP } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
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
          className="text-red-500"
          weight="semibold"
        >
          <Text scale="sm">
            <Trans id="p6dT0Z" />
          </Text>
          <button
            data-element-id="export-copy-json-button"
            className="whitespace-nowrap inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(value3));
              toast.dismiss(value5.id);
              toast.success(value4);
            }}
          >
            <Trans id="kjMqSj" />
          </button>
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
