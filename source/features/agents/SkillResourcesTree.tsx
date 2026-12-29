import { DisclosureChevron } from "../../shared/ui/DisclosureChevron.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { Trans, useLingui } from "@lingui/react";
import {
  PluginSkillInstructions,
  PluginSkillOverview,
} from "../plugins/PluginDetailsAndSettings.tsx";
import { useMemo, useState } from "react";
import { formatBytes } from "../../shared/utils/text.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DetailsEmptyNote } from "../../shared/ui/text/DetailsEmptyNote.tsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import {
  SkillFileIcon,
  SkillFileRow,
  SkillFileSize,
  SkillFolderFileCount,
  SkillFolderIcon,
  SkillResourcesDirToggle,
  SkillTreePanel,
} from "./SkillResourcesTreeElements.tsx";
import type { Plugin } from "../../shared/types";
import type { MouseEventHandler, ReactNode } from "react";

const countFiles = (node: any) => {
  let length = node.files.length;
  for (const dir of node.dirs.values()) length += countFiles(dir);
  return length;
};

interface SkillResourcesDirItemViewProps {
  name: ReactNode;
  node: any;
  depth: number;
  expanded: boolean;
  onToggle: MouseEventHandler<HTMLButtonElement>;
}

function SkillResourcesDirItemView({
  name,
  node,
  depth,
  expanded,
  onToggle,
}: SkillResourcesDirItemViewProps) {
  const fileCount = countFiles(node);
  return (
    <li data-element-id="skill-resources-dir-item" data-element-key={node.path}>
      <SkillResourcesDirToggle
        data-element-id="skill-resources-dir-toggle-button"
        type="button"
        onClick={onToggle}
        style={{
          paddingInlineStart: `${20 * depth + 4}px`,
        }}
      >
        <DisclosureChevron size="3.5" noShrink expanded={expanded} />
        <SkillFolderIcon />
        <Text truncate grow layout="start">
          {name}
        </Text>
        <SkillFolderFileCount>{fileCount}</SkillFolderFileCount>
      </SkillResourcesDirToggle>
    </li>
  );
}

function SkillFileItem({ file, depth }: { file: any; depth: number }) {
  return (
    <li>
      <SkillFileRow
        style={{
          paddingInlineStart: `${20 * depth + 10}px`,
        }}
      >
        <SkillFileIcon />
        <Text truncate grow layout="start" title={file.path}>
          {file.name}
        </Text>
        {typeof file.size == "number" ? (
          <SkillFileSize>{formatBytes(file.size)}</SkillFileSize>
        ) : null}
      </SkillFileRow>
    </li>
  );
}

interface SkillTreeNodeProps {
  node: Record<string, any>;
  depth: number;
  expandedPaths: Set<unknown>;
  toggle: (value: string) => void;
}

function SkillTreeNode({ node, depth, expandedPaths, toggle }: SkillTreeNodeProps) {
  const items = useMemo(
    () =>
      [...node.dirs.entries()].sort(([text], [rightName]) =>
        text.toLowerCase().localeCompare(rightName.toLowerCase()),
      ),
    [node],
  );
  const sortedFiles = useMemo(
    () =>
      [...node.files].sort((left, right) =>
        left.name.toLowerCase().localeCompare(right.name.toLowerCase()),
      ),
    [node],
  );
  return (
    <>
      {items.map(([name, node]) => {
        const expanded = expandedPaths.has(node.path);
        return (
          <div key={node.path}>
            <SkillResourcesDirItemView
              name={name}
              node={node}
              depth={depth}
              expanded={expanded}
              onToggle={() => toggle(node.path)}
            />
            {expanded ? (
              <SkillTreeNode
                node={node}
                depth={depth + 1}
                expandedPaths={expandedPaths}
                toggle={toggle}
              />
            ) : null}
          </div>
        );
      })}
      {sortedFiles.map((file) => (
        <SkillFileItem file={file} depth={depth} key={file.path} />
      ))}
    </>
  );
}

function buildResourceTree(items: any[]) {
  const result: Record<string, any> = {
    dirs: new Map(),
    files: [],
  };
  for (const item of items) {
    if (!item?.path) continue;
    const pathParts = item.path.split("/").filter(Boolean);
    if (pathParts.length === 0) continue;
    let dir = result;
    for (let index = 0; index < pathParts.length - 1; index++) {
      const directoryName = pathParts[index];
      if (!dir.dirs.has(directoryName)) {
        dir.dirs.set(directoryName, {
          dirs: new Map(),
          files: [],
          path: pathParts.slice(0, index + 1).join("/"),
        });
      }
      dir = dir.dirs.get(directoryName);
    }
    dir.files.push({
      ...item,
      name: pathParts[pathParts.length - 1],
    });
  }
  return result;
}

function PluginResources({ plugin: openedSkill }: { plugin: Plugin }) {
  const resourcesIndex = openedSkill?.skill?.resourcesIndex;
  const rootNode = useMemo(
    () => buildResourceTree(Array.isArray(resourcesIndex) ? resourcesIndex : []),
    [resourcesIndex],
  );
  const [expandedPaths, setExpandedPaths] = useState(() => new Set());
  return Array.isArray(resourcesIndex) && resourcesIndex.length !== 0 ? (
    <SkillTreePanel as="ul">
      <SkillTreeNode
        node={rootNode}
        depth={0}
        expandedPaths={expandedPaths}
        toggle={(folderPath) => {
          setExpandedPaths((previousExpandedPaths) => {
            const previousExpandedPathsSet = new Set(previousExpandedPaths);
            if (previousExpandedPathsSet.has(folderPath)) {
              previousExpandedPathsSet.delete(folderPath);
            } else {
              previousExpandedPathsSet.add(folderPath);
            }
            return previousExpandedPathsSet;
          });
        }}
      />
    </SkillTreePanel>
  ) : (
    <DetailsEmptyNote>
      <Trans id="bYVlQk" /* This skill has no bundled files. */ />
    </DetailsEmptyNote>
  );
}

export function SkillResourcesTree({ openedSkill }: { openedSkill: Plugin }) {
  const { _ } = useLingui();
  const length = openedSkill?.skill?.resourcesIndex?.length || 0;
  const tabList = useMemo(() => {
    const items = [
      {
        id: "Overview",
        label: _({
          id: "6_dCYd" /* Overview */,
        }),
      },
      {
        id: "Instructions",
        label: _({
          id: "NxHkkp" /* Instructions */,
        }),
      },
    ];
    if (length > 0) {
      items.push({
        id: "Resources",
        label: _({
          id: "Jis3S5" /* Resources ({resourceCount}) */,
          values: {
            resourceCount: length,
          },
        }),
      });
    }
    return items;
  }, [length, _]);
  const [selectedResourceID, setSelectedResourceID] = useState("Overview");
  const selectedResource = tabList.find((tab) => tab.id === selectedResourceID) || tabList[0];
  return (
    <Column fullHeight minHeightZero>
      <Stack noShrink>
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={tabList}
          selectedTab={selectedResource}
          setSelectedTab={(selectedTab: any) => setSelectedResourceID(selectedTab.id)}
        />
      </Stack>
      <ScrollingPane mt="4">
        {selectedResource.id === "Overview" ? <PluginSkillOverview plugin={openedSkill} /> : null}
        {selectedResource.id === "Instructions" ? (
          <PluginSkillInstructions plugin={openedSkill} />
        ) : null}
        {selectedResource.id === "Resources" ? <PluginResources plugin={openedSkill} /> : null}
      </ScrollingPane>
    </Column>
  );
}
