import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useChatPanels,
} from "./context/composerContexts.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";

/** Details of the agent that was clicked in the chat. */
export function ViewedAgentDialog() {
  const { allPlugins, chatFeatures } = useWorkspaceOptions();
  const { canUseTemporaryChats } = useChatSession();
  const { findCharacterByID, getModelInfo, responseModels } = useComposerModel();
  const { viewedCharacter, setViewedCharacter, viewedCharacterMemories } = useChatPanels();
  const viewedAgent = viewedCharacter ? findCharacterByID(viewedCharacter.id) : undefined;
  const viewedAgentModel = viewedAgent?.isEnforceDefaultModel
    ? getModelInfo(viewedAgent?.defaultModel)
    : null;
  return (
    <AppDialog
      data-element-id="chat-agent-info-dialog"
      open={!!viewedCharacter}
      setOpen={setViewedCharacter}
      size="lg"
    >
      {viewedCharacter ? (
        <CurrentCharacter
          character={viewedAgent}
          installedPlugins={allPlugins}
          responseModels={viewedAgentModel ? [viewedAgentModel] : responseModels}
          allowChange={false}
          showDetails={true}
          modelTitle={viewedAgentModel?.title}
          showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
          memories={viewedCharacterMemories}
          canUseTemporaryChats={canUseTemporaryChats}
        />
      ) : null}
    </AppDialog>
  );
}
