import type { Prompt } from "../../shared/types";
import { Stack } from "../../shared/ui/Stack.tsx";
import { getMessageText } from "../chat/conversation/messageText.ts";
import { CanvasMarkdownEditor } from "./CanvasElements.tsx";
import { useCanvasPrompts } from "./canvasPreferences.ts";

interface CanvasProps {
  onMessageContentUpdate?: (
    inputValue: string | ((prevState: string | undefined) => string | undefined) | undefined,
  ) => void;
  onGetAIResponse?: (value: { content: any; prompt: string }) => any;
  onClose?: () => void;
  value?: string;
  maxLength?: number;
}

interface HandleRewriteInput {
  prompt?: Prompt;
  selectedText?: any;
  content?: any;
}

const Canvas = ({
  onMessageContentUpdate,
  onGetAIResponse,
  onClose,
  value,
  maxLength,
}: CanvasProps) => {
  const [
    {
      partialRewrite = 'Rewrite the following selected content from the previous message: "{selectedText}". Reply strictly with the rewritten text and nothing else. For code, if it\'s in an existing codeblock you **must not** reply with this format ```language\n{code}\n```, only the {code} itself. Do not include any additional commentary or explanations.',
      fullRewrite = "Rewrite the entire previous message.  Reply strictly with the rewritten text and nothing else. Do not include any additional commentary or explanations.",
    },
  ] = useCanvasPrompts({});
  const handleRewrite = async ({ prompt, selectedText, content }: HandleRewriteInput) => {
    const aiResponse = await onGetAIResponse!({
      content,
      prompt: [
        selectedText ? partialRewrite.replace("{selectedText}", selectedText) : fullRewrite,
        prompt,
      ]
        .filter(Boolean)
        .join(" "),
    });
    if (aiResponse?.content) return getMessageText(aiResponse.content);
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
