import { AttachmentAndImageViewer } from "../../chat/AttachmentAndImageViewer.jsx";
import { fetchPresignedText } from "../../attachments/PresignedResourceFetch.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
export function chatComposerHandler5(
  {
    allowToShowCostEstimation,
    callback17,
    chatFeatures,
    content,
    edittingIndex,
    fallbackModel,
    handleMessageContentUpdate,
    modelInfo,
    ref4,
    ref6,
    setState3,
    setState4,
    showEstimatedCost2,
    state3,
    state4,
    state5,
    state6,
  },
  item,
  index,
) {
  return (
    <AttachmentAndImageViewer
      attachmentFile={item}
      allowPreview={false}
      loading={item.id && state4.has(item.id)}
      showError={state6.has(item.id)}
      uploadProgress={state5.get(item.id)?.progress}
      onRemove={() => {
        ref4.current.cancelUpload(item);
        setState3(state3.filter((item2, index2) => index2 !== index));
      }}
      onPasteAsText={async () => {
        let text5 = item.text || "";
        if (!text5 && item.sync?.url)
          try {
            setState4((previousState4) => {
              let set = new Set(previousState4);
              set.add(item.id);
              return set;
            });
            text5 = await fetchPresignedText(item.sync.url);
          } catch (error) {
            console.error("error fetching attachment", error);
            toast.error(
              CoreI18n._({
                id: "RR2vNF",
              }),
            );
            return;
          } finally {
            setState4((previousState4) => {
              let set = new Set(previousState4);
              set.delete(item.id);
              return set;
            });
          }
        if (
          ref6.current?.selectionStart !== undefined &&
          ref6.current?.selectionEnd !== undefined
        ) {
          let selectionStart = ref6.current?.selectionStart,
            selectionEnd = ref6.current?.selectionEnd;
          handleMessageContentUpdate(
            content.slice(0, selectionStart) +
              text5 +
              content.slice(selectionEnd),
          );
          setState3(state3.filter((item2, index2) => index2 !== index));
          setTimeout(() => {
            callback17(true);
            ref6.current?.setSelectionRange(
              selectionStart,
              selectionStart + text5.length,
            );
          }, 300);
          return;
        }
        handleMessageContentUpdate(text5);
        setState3(state3.filter((item2, index2) => index2 !== index));
        ref6.current &&
          setTimeout(() => {
            callback17(true);
            ref6.current?.setSelectionRange(
              ref6.current.value.length,
              ref6.current.value.length,
            );
            ref6.current?.scrollTo?.(0, ref6.current.scrollHeight);
          }, 300);
      }}
      onRename={
        -1 === edittingIndex
          ? (value6) => {
              setState3(
                state3.map((item2, index2) =>
                  index2 === index
                    ? {
                        ...item2,
                        metadata: {
                          ...item2.metadata,
                          name: value6,
                        },
                      }
                    : item2,
                ),
              );
            }
          : undefined
      }
      model={fallbackModel}
      showEstimatedCost={
        isChatFeatureEnabled("showChatInfo", chatFeatures) &&
        allowToShowCostEstimation &&
        showEstimatedCost2
      }
      modelInfo={modelInfo}
      key={item.id || item.metadata?.localBlobID || index}
    />
  );
}
