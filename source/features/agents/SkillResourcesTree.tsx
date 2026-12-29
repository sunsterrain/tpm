import {
  type ComponentProps,
  type ElementType,
  type MouseEventHandler,
  type ReactNode,
  useMemo,
  useState,
} from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { FolderIcon } from "../../shared/icons/FolderIcon.tsx";

import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { DisclosureChevron } from "../../shared/ui/DisclosureChevron.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { Trans, useLingui } from "@lingui/react";
import {
  PluginSkillInstructions,
  PluginSkillOverview,
} from "../plugins/PluginDetailsAndSettings.tsx";
import { formatBytes } from "../../shared/utils/text.ts";

import { DetailsEmptyNote } from "../../shared/ui/text/DetailsEmptyNote.tsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";

import type { Plugin } from "../../shared/types";
import { toggleInSet } from "../../shared/utils/toggleSelection.ts";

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
        <DisclosureChevron className="w-3.5 h-3.5 shrink-0" expanded={expanded} />
        <FolderIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
        <span className="truncate flex-1 text-start">{name}</span>
        <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500 tabular-nums">
          {fileCount}
        </span>
      </SkillResourcesDirToggle>
    </li>
  );
}

function SkillFileItem({ file, depth }: { file: any; depth: number }) {
  return (
    <li>
      <div
        className="flex items-center w-full gap-2.5 text-sm font-mono py-1.5 rounded text-slate-700 dark:text-slate-300"
        style={{
          paddingInlineStart: `${20 * depth + 10}px`,
        }}
      >
        <DocumentIcon className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500" />
        <span className="truncate flex-1 text-start" title={file.path}>
          {file.name}
        </span>
        {typeof file.size == "number" ? (
          <span className="text-slate-500 text-xs shrink-0 tabular-nums dark:text-slate-500">
            {formatBytes(file.size)}
          </span>
        ) : null}
      </div>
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
          setExpandedPaths((previousItems) => toggleInSet(previousItems, folderPath));
        }}
      />
    </SkillTreePanel>
  ) : (
    <DetailsEmptyNote>
      <Trans id="This skill has no bundled files." />
    </DetailsEmptyNote>
  );
}

export function SkillResourcesTree({ openedSkill }: { openedSkill: Plugin }) {
  const { _: translate } = useLingui();
  const length = openedSkill?.skill?.resourcesIndex?.length || 0;
  const tabList = useMemo(() => {
    const items = [
      {
        id: "Overview",
        label: translate("Overview"),
      },
      {
        id: "Instructions",
        label: translate("Instructions"),
      },
    ];
    if (length > 0) {
      items.push({
        id: "Resources",
        label: translate("Resources ({resourceCount})", {
          resourceCount: length,
        }),
      });
    }
    return items;
  }, [length, translate]);
  const [selectedResourceID, setSelectedResourceID] = useState("Overview");
  const selectedResource = tabList.find((tab) => tab.id === selectedResourceID) || tabList[0];
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0">
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={tabList}
          selectedTab={selectedResource}
          setSelectedTab={(selectedTab: any) => setSelectedResourceID(selectedTab.id)}
        />
      </div>
      <ScrollingPane className="mt-4">
        {selectedResource.id === "Overview" ? <PluginSkillOverview plugin={openedSkill} /> : null}
        {selectedResource.id === "Instructions" ? (
          <PluginSkillInstructions plugin={openedSkill} />
        ) : null}
        {selectedResource.id === "Resources" ? <PluginResources plugin={openedSkill} /> : null}
      </ScrollingPane>
    </div>
  );
}

function SkillResourcesDirToggle(props: ButtonProps) {
  return (
    <Button
      className="flex items-center text-slate-700 dark:text-slate-200 rounded font-medium w-full text-sm py-1.5 px-1 gap-2.5 hover:bg-slate-100 dark:hover:bg-white/5"
      {...props}
    />
  );
}

function SkillTreePanel({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-y-auto custom-scrollbar min-h-0 h-full"
      {...props}
    />
  );
}
