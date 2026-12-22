import { IS_TYPINGMIND_MAC_APP } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { format } from "date-fns";
export async function exportChats({ chatStoreRef, serverHostConfig }, value) {
  const value3 = {
    data: {
      chats: await chatStoreRef.current.getChatsByIDs(value),
    },
  };
  if (IS_TYPINGMIND_MAC_APP) {
    const value4 = i18n._({
      id: "N1xAiY" /* Export data copied to clipboard. Please save it to a file manually. */,
    });
    try {
      toast((value5) => (
        <SplitRow gap="2" className="text-red-500" weight="semibold">
          <Text scale="sm">
            <Trans
              id="p6dT0Z" /* Please click the "Copy JSON" button to copy the export data */
            />
          </Text>
          <ActionButton
            data-element-id="export-copy-json-button"
            gap="2"
            padding="compact"
            wrap="nowrap"
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(value3));
              toast.dismiss(value5.id);
              toast.success(value4);
            }}
          >
            <Trans id="kjMqSj" /* Copy JSON */ />
          </ActionButton>
        </SplitRow>
      ));
    } catch (error) {
      toast.error(
        i18n._({
          id: "txJZaW" /* Sorry, there was an issue */,
        }),
      );
    }
  } else {
    const date = new Date();
    const text4 =
      serverHostConfig?.displayBrand === "TypingMind" ||
      serverHostConfig?.displayBrand === "Typing Mind"
        ? "_typingmind"
        : serverHostConfig?.subdomain
          ? "_" + serverHostConfig?.subdomain
          : "";
    const text5 = `${format(date, "yyyyMMdd_HHmmss")}${text4}_chats.json`;
    const blob = new Blob([JSON.stringify(value3)], {
      type: "application/json",
    });
    const objectUrl = URL.createObjectURL(blob);
    const element = document.createElement("a");
    element.setAttribute("href", objectUrl);
    element.setAttribute("download", text5);
    document.body.appendChild(element);
    element.click();
    element.remove();
    URL.revokeObjectURL(objectUrl);
  }
}
