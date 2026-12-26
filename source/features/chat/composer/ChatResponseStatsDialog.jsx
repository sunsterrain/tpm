import {
  useWorkspaceOptions,
  useComposerModel,
  useChatPanels,
} from "./context/composerContexts.js";
import { ResponseStatsDialog } from "../conversation/ResponseStatsDialog.jsx";

/** Tokens, cost and speed of one answer. */
export function ChatResponseStatsDialog() {
  const { allowToShowCostEstimation } = useWorkspaceOptions();
  const { getModelInfo } = useComposerModel();
  const { responseInfo, setResponseInfo } = useChatPanels();
  return (
    <ResponseStatsDialog
      open={!!responseInfo}
      setOpen={(open) => {
        if (!open) {
          setResponseInfo(null);
        }
      }}
      response={responseInfo}
      modelInfo={responseInfo ? getModelInfo(responseInfo.model) : undefined}
      showCostEstimation={allowToShowCostEstimation}
    />
  );
}
