import type { Memory, Agent, DynamicContextEndpoint, Model } from "../../../shared/types";

import { Trans } from "@lingui/react";

import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";
import { SmallSectionHeading } from "../ui/SmallSectionHeading.tsx";

import { ProjectItemChip } from "../ui/ProjectItemChip.tsx";
import { OverflowCountChip } from "../ui/OverflowCountChip.tsx";

import { PopoverItemButton } from "../../../shared/ui/buttons/PopoverItemButton.tsx";
import type { getMemoryTitleAndDescription } from "../../agents/memoryCommandRuntimeHelpers.ts";
import type { ReactNode, Dispatch } from "react";

interface ProjectInfoSummaryProps {
  systemMessage: ReactNode;
  model: string;
  modelInfo?: Model | null;
  character: Agent;
  files: any[];
  visibleMemories: { memory: Memory; metadata: ReturnType<typeof getMemoryTitleAndDescription> }[];
  setMemory: Dispatch<any>;
  dynamicContextEndpoints: DynamicContextEndpoint[];
}

export function ProjectInfoSummary({
  systemMessage,
  model,
  modelInfo,
  character,
  files,
  visibleMemories,
  setMemory,
  dynamicContextEndpoints,
}: ProjectInfoSummaryProps) {
  return (
    <div className="flex flex-col gap-3 p-2">
      {systemMessage ? (
        <div className="flex flex-col cursor-default gap-1.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Trans id={"Project context & instructions"} />
          </span>
          <div className="text-slate-700 dark:text-slate-300 p-2 rounded-lg text-xs bg-slate-100 dark:bg-white/15">
            <span className="line-clamp-3">{systemMessage}</span>
          </div>
        </div>
      ) : null}
      {model ? (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Trans id="Starting model" />
          </span>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
            <ModelAndProviderIcons model={model} size="size4" />
            <span className="truncate">{modelInfo?.title || model}</span>
          </div>
        </div>
      ) : null}
      {character ? (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Trans id="Assigned AI agent" />
          </span>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
            <ResolvedImageAndCharacterAvatar character={character} size="size4" />
            <span className="truncate">
              {character.title || character.name || i18n._("Unnamed agent")}
            </span>
          </div>
        </div>
      ) : null}
      {files.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Trans id="Project documents" />
            </span>
            <span className="text-slate-400 dark:text-slate-500">({files.length})</span>
          </SmallSectionHeading>
          <div className="flex flex-wrap gap-1">
            {files.slice(0, 3).map((file, index) => (
              <ProjectItemChip key={file.id || index}>
                {file.metadata?.name || file.title || i18n._("Unnamed file")}
              </ProjectItemChip>
            ))}
            {files.length > 3 ? (
              <OverflowCountChip className="px-1">+{files.length - 3}</OverflowCountChip>
            ) : null}
          </div>
        </div>
      ) : null}
      {visibleMemories.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <span>
              <Trans id="Memories" />
            </span>
            <span className="text-slate-400 dark:text-slate-500">({visibleMemories.length})</span>
          </SmallSectionHeading>
          <ul
            data-element-id="project-info-memory-list"
            className="custom-scrollbar max-h-[7.5rem] overflow-y-auto"
          >
            {visibleMemories.map(({ memory, metadata }) => (
              <li
                data-element-id="project-info-memory-item"
                data-element-key={memory.id}
                key={memory.id}
              >
                <PopoverItemButton
                  data-element-id="project-info-memory-button"
                  type="button"
                  title={metadata.title}
                  onClick={() => setMemory(memory)}
                >
                  {metadata.title}
                </PopoverItemButton>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {dynamicContextEndpoints.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Trans id="Dynamic context" />
            </span>
            <span className="text-slate-400 dark:text-slate-500">
              ({dynamicContextEndpoints.length})
            </span>
          </SmallSectionHeading>
          <div className="flex flex-wrap gap-1">
            {dynamicContextEndpoints.slice(0, 3).map((dynamicContextEndpoint, index) => (
              <ProjectItemChip key={dynamicContextEndpoint.id || index}>
                {dynamicContextEndpoint.name || i18n._("Unnamed endpoint")}
              </ProjectItemChip>
            ))}
            {dynamicContextEndpoints.length > 3 ? (
              <OverflowCountChip className="px-2">
                +{dynamicContextEndpoints.length - 3}
              </OverflowCountChip>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
