import type { Memory } from "../../../shared/types";
import { Column } from "../../../shared/ui/Column.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ProjectInfoHint } from "./ProjectInfoElements.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";
import { SmallSectionHeading } from "../ui/SmallSectionHeading.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import { ProjectItemChip } from "../ui/ProjectItemChip.tsx";
import { OverflowCountChip } from "../ui/OverflowCountChip.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { PopoverItemButton } from "../../../shared/ui/buttons/PopoverItemButton.tsx";
import type { Agent, DynamicContextEndpoint, Model } from "../../../shared/types";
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
    <Column gap="3" padding="2">
      {systemMessage ? (
        <Column cursor="default" gap="1.5">
          <Text scale="xs" weight="semibold" tone="label">
            <Trans id="XC1WDF" /* Project context & instructions */ />
          </Text>
          <ProjectInfoHint>
            <Text lineClamp="3">{systemMessage}</Text>
          </ProjectInfoHint>
        </Column>
      ) : null}
      {model ? (
        <Column gap="1.5">
          <Text scale="xs" weight="semibold" tone="label">
            <Trans id="473JrP" /* Starting model */ />
          </Text>
          <Row gap="2" tone="label" textSize="xs">
            <ModelAndProviderIcons model={model} size="size4" />
            <Text truncate>{modelInfo?.title || model}</Text>
          </Row>
        </Column>
      ) : null}
      {character ? (
        <Column gap="1.5">
          <Text scale="xs" weight="semibold" tone="label">
            <Trans id="c8gY9W" /* Assigned AI agent */ />
          </Text>
          <Row gap="2" tone="label" textSize="xs">
            <ResolvedImageAndCharacterAvatar character={character} size="size4" />
            <Text truncate>
              {character.title ||
                character.name ||
                i18n._({
                  id: "NXcIL1" /* Unnamed agent */,
                })}
            </Text>
          </Row>
        </Column>
      ) : null}
      {files.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <Text scale="xs" weight="semibold" tone="label">
              <Trans id="IK1rrU" /* Project documents */ />
            </Text>
            <Text tone="faint">({files.length})</Text>
          </SmallSectionHeading>
          <WrappingRow gap="1">
            {files.slice(0, 3).map((file, index) => (
              <ProjectItemChip key={file.id || index}>
                {file.metadata?.name ||
                  file.title ||
                  i18n._({
                    id: "9RmWt0" /* Unnamed file */,
                  })}
              </ProjectItemChip>
            ))}
            {files.length > 3 ? (
              <OverflowCountChip px="1">+{files.length - 3}</OverflowCountChip>
            ) : null}
          </WrappingRow>
        </div>
      ) : null}
      {visibleMemories.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <span>
              <Trans id="QCEzof" /* Memories */ />
            </span>
            <Text tone="faint">({visibleMemories.length})</Text>
          </SmallSectionHeading>
          <Stack
            as="ul"
            data-element-id="project-info-memory-list"
            scrollbar
            maxHeight="7.5rem"
            overflow="yAuto"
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
          </Stack>
        </div>
      ) : null}
      {dynamicContextEndpoints.length > 0 ? (
        <div>
          <SmallSectionHeading>
            <Text scale="xs" weight="semibold" tone="label">
              <Trans id="tonI3H" /* Dynamic context */ />
            </Text>
            <Text tone="faint">({dynamicContextEndpoints.length})</Text>
          </SmallSectionHeading>
          <WrappingRow gap="1">
            {dynamicContextEndpoints.slice(0, 3).map((dynamicContextEndpoint, index) => (
              <ProjectItemChip key={dynamicContextEndpoint.id || index}>
                {dynamicContextEndpoint.name ||
                  i18n._({
                    id: "mz1DOd" /* Unnamed endpoint */,
                  })}
              </ProjectItemChip>
            ))}
            {dynamicContextEndpoints.length > 3 ? (
              <OverflowCountChip px="2">+{dynamicContextEndpoints.length - 3}</OverflowCountChip>
            ) : null}
          </WrappingRow>
        </div>
      ) : null}
    </Column>
  );
}
