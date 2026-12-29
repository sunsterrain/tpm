import type { Plugin, Translate } from "../../../shared/types";
import { AgentPluginChoices } from "./AgentPluginChoices.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";

import { Trans } from "@lingui/react";
import { CharacterSpeechSettings } from "../CharacterSpeechSettings.tsx";

import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";
import type { Dispatch, ReactElement, ReactNode, SetStateAction } from "react";

function getSpeechSourceLabel(speechSettings: Record<string, any>, _: Translate) {
  if (speechSettings?.speechSource === "openai-text-to-speech")
    return _({
      id: "OpenAI TTS",
    });
  if (speechSettings?.speechSource === "elevenlabs")
    return _({
      id: "ElevenLabs TTS",
    });
  if (speechSettings?.speechSource === "browser")
    return _({
      id: "Browser TTS",
    });
  return null;
}

interface AgentToolsAndSkillsProps {
  agentEditorRenderers: (
    value:
      | { sectionCode: string; title: string; indicator: () => void; children: ReactElement }
      | ReactNode,
  ) => any;
  translate: Translate;
  isEnforceAssignedPlugins: boolean;
  renderBadgeLabel: (label: string | number | null) => ReactNode;
  assignedPlugins: Record<string, any>;
  setIsEnforceAssignedPlugins: Dispatch<SetStateAction<boolean>>;
  setAssignedPlugins: (value: Record<string, any> | ((previous: any) => any)) => void;
  assignedPluginList: any[];
  allPlugins: Plugin[];
  renderPluginChoice: (value: { title: ReactNode; plugins: any }) => ReactNode;
  pluginChoices: Record<string, any>;
  isEnforceSpeechSettings: boolean;
  speechSettings: Record<string, any>;
  setIsEnforceSpeechSettings: Dispatch<SetStateAction<boolean>>;
  isOrgAdmin: boolean;
  setSpeechSettings: (value: SetStateAction<Record<string, any>>) => void;
}

export function AgentToolsAndSkills({
  agentEditorRenderers,
  translate,
  isEnforceAssignedPlugins,
  renderBadgeLabel,
  assignedPlugins,
  setIsEnforceAssignedPlugins,
  setAssignedPlugins,
  assignedPluginList,
  allPlugins,
  renderPluginChoice,
  pluginChoices,
  isEnforceSpeechSettings,
  speechSettings,
  setIsEnforceSpeechSettings,
  isOrgAdmin,
  setSpeechSettings,
}: AgentToolsAndSkillsProps) {
  return (
    <div className="flex flex-col gap-1">
      <FormGroupCaption>
        <Trans id={"Tools & skills"} />
      </FormGroupCaption>
      {agentEditorRenderers({
        sectionCode: "assigned-tools",
        title: translate("Assigned tools"),
        indicator: () => {
          if (isEnforceAssignedPlugins)
            return renderBadgeLabel(
              Object.keys(assignedPlugins).filter((pluginID) => assignedPlugins[pluginID]).length ||
                0,
            );
        },
        children: (
          <>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-plugins-checkbox"
              className="text-gray-200"
              label={translate("Assign tools & skills for this AI agent")}
              description={translate(
                "Users can't change the assigned tools, MCP connectors, skills, or plugins when using this AI agent.",
              )}
              enabled={isEnforceAssignedPlugins}
              setEnabled={(enabled) => {
                setIsEnforceAssignedPlugins(enabled);
                if (!enabled) {
                  setAssignedPlugins({});
                }
              }}
            />
            {isEnforceAssignedPlugins ? (
              <AgentPluginChoices
                assignedPluginList={assignedPluginList}
                setAssignedPlugins={setAssignedPlugins}
                translate={translate}
                allPlugins={allPlugins}
                renderPluginChoice={renderPluginChoice}
                pluginChoices={pluginChoices}
              />
            ) : null}
          </>
        ),
      })}
      {agentEditorRenderers({
        sectionCode: "text-to-speech",
        title: translate("Text-to-speech"),
        indicator: () => {
          if (isEnforceSpeechSettings)
            return renderBadgeLabel(getSpeechSourceLabel(speechSettings, translate));
        },
        children: (
          <div>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-speech-checkbox"
              className="text-gray-200"
              label={translate("Assign text-to-speech settings for this AI agent")}
              enabled={isEnforceSpeechSettings}
              setEnabled={setIsEnforceSpeechSettings}
            />
            {isEnforceSpeechSettings ? (
              <CharacterSpeechSettings
                isOrgAdmin={isOrgAdmin}
                speechSettings={speechSettings}
                setSpeechSettings={setSpeechSettings}
                showDisabledOption={false}
              />
            ) : null}
          </div>
        ),
      })}
    </div>
  );
}
