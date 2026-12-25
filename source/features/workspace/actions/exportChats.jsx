import { IS_TYPINGMIND_MAC_APP } from "../../../shared/utils/browser.js";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { ActionButton } from "../../../shared/ui/ActionButton.jsx";
import { format } from "date-fns";

export async function exportChats({ chatStoreRef, serverHostConfig }, chatIDs) {
  const exportData = {
    data: {
      chats: await chatStoreRef.current.getChatsByIDs(chatIDs),
    },
  };
  if (IS_TYPINGMIND_MAC_APP) {
    const copiedMessage = i18n._({
      id: "N1xAiY" /* Export data copied to clipboard. Please save it to a file manually. */,
    });
    try {
      toast((toastItem) => (
        <SplitRow gap="2" tone="error" weight="semibold">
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
              navigator.clipboard.writeText(JSON.stringify(exportData));
              toast.dismiss(toastItem.id);
              toast.success(copiedMessage);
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
    const brandSuffix =
      serverHostConfig?.displayBrand === "TypingMind" ||
      serverHostConfig?.displayBrand === "Typing Mind"
        ? "_typingmind"
        : serverHostConfig?.subdomain
          ? "_" + serverHostConfig?.subdomain
          : "";
    const fileName = `${format(date, "yyyyMMdd_HHmmss")}${brandSuffix}_chats.json`;
    const blob = new Blob([JSON.stringify(exportData)], {
      type: "application/json",
    });
    const objectUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.setAttribute("href", objectUrl);
    downloadLink.setAttribute("download", fileName);
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    URL.revokeObjectURL(objectUrl);
  }
}
