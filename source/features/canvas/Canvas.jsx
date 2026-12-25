import { Stack } from "../../shared/ui/Stack.jsx";
import { getMessageText } from "../chat/conversation/messageText.js";
import { CanvasMarkdownEditor } from "./CanvasElements.jsx";
import { useCanvasPrompts } from "./canvasPreferences.js";

const Canvas = ({ onMessageContentUpdate, onGetAIResponse, onClose, value, maxLength }) => {
  const [
    {
      partialRewrite = 'Rewrite the following selected content from the previous message: "{selectedText}". Reply strictly with the rewritten text and nothing else. For code, if it\'s in an existing codeblock you **must not** reply with this format ```language\n{code}\n```, only the {code} itself. Do not include any additional commentary or explanations.',
      fullRewrite = "Rewrite the entire previous message.  Reply strictly with the rewritten text and nothing else. Do not include any additional commentary or explanations.",
    },
  ] = useCanvasPrompts({});
  const handleRewrite = async ({ prompt, selectedText, content }) => {
    const onGetAIResponseResult = await onGetAIResponse({
      content,
      prompt: [
        selectedText ? partialRewrite.replace("{selectedText}", selectedText) : fullRewrite,
        prompt,
      ]
        .filter(Boolean)
        .join(" "),
    });
    if (onGetAIResponseResult?.content) return getMessageText(onGetAIResponseResult.content);
    throw Error("Failed to get AI response");
  };
  return (
    <Stack position="relative" fullHeight>
      <CanvasMarkdownEditor
        value={value}
        maxLength={maxLength}
        onChange={onMessageContentUpdate}
        toolbarProps={{
          onRewrite: onGetAIResponse ? handleRewrite : undefined,
          onClose,
        }}
      />
    </Stack>
  );
};

export const CanvasApi = {
  default: Canvas,
};
