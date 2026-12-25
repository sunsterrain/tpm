import { TabBar } from "../ui/TabBar.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { Trans, useLingui } from "@lingui/react";
import { PluginSkillInstructions } from "../plugins/PluginDetailsAndSettings.jsx";
import { PluginSkillOverview } from "../plugins/PluginDetailsAndSettings.jsx";
import { useMemo, useState } from "react";
import { formatBytes } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Button } from "../components/ui/Button.jsx";
const countFiles = (node) => {
  let length = node.files.length;
  for (const dir of node.dirs.values()) length += countFiles(dir);
  return length;
};
function SkillResourcesDirItemView({ name, node, depth, expanded, onToggle }) {
  const countFilesResult = countFiles(node);
  return (
    <li data-element-id="skill-resources-dir-item" data-element-key={node.path}>
      <Button
        data-element-id="skill-resources-dir-toggle-button"
        type="button"
        onClick={onToggle}
        layout="row"
        tone="heading"
        rounded="sm"
        weight="medium"
        fullWidth
        scale="sm"
        py="1.5"
        px="1"
        className="gap-2.5 hover:bg-slate-100 dark:hover:bg-white/5"
        style={{
          paddingInlineStart: `${20 * depth + 4}px`,
        }}
      >
        <ChevronRightIcon
          className={joinClassNames(
            "w-3.5 h-3.5 shrink-0 transition-transform",
            expanded ? "rotate-90 rtl:-rotate-90" : "",
          )}
        />
        <FolderIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
        <Text truncate grow layout="start">
          {name}
        </Text>
        <Text noShrink scale="xs" tone="faint" tabular>
          {countFilesResult}
        </Text>
      </Button>
    </li>
  );
}
function FileDepthView({ file, depth }) {
  return (
    <li>
      <Row
        fullWidth
        gap="2.5"
        textSize="sm"
        mono
        py="1.5"
        extraClassName="rounded text-slate-700 dark:text-slate-300"
        style={{
          paddingInlineStart: `${20 * depth + 10}px`,
        }}
      >
        <DocumentIcon className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500" />
        <Text truncate grow layout="start" title={file.path}>
          {file.name}
        </Text>
        {typeof file.size == "number" ? (
          <Text
            tone="slateMuted"
            scale="xs"
            noShrink
            tabular
            className="dark:text-slate-500"
          >
            {formatBytes(file.size)}
          </Text>
        ) : null}
      </Row>
    </li>
  );
}
function NodeDepthView({ node, depth, expandedPaths, toggle }) {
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
              <NodeDepthView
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
        <FileDepthView file={file} depth={depth} key={file.path} />
      ))}
    </>
  );
}
function PluginView({ plugin }) {
  const resourcesIndex = plugin?.skill?.resourcesIndex;
  const node = useMemo(
    () =>
      ((items) => {
        const result = {
          dirs: new Map(),
          files: [],
        };
        for (const item of items) {
          if (!item?.path) continue;
          const filtered = item.path.split("/").filter(Boolean);
          if (filtered.length === 0) continue;
          let dir = result;
          for (let index = 0; index < filtered.length - 1; index++) {
            const filteredEntry = filtered[index];
            if (!dir.dirs.has(filteredEntry)) {
              dir.dirs.set(filteredEntry, {
                dirs: new Map(),
                files: [],
                path: filtered.slice(0, index + 1).join("/"),
              });
            }
            dir = dir.dirs.get(filteredEntry);
          }
          dir.files.push({
            ...item,
            name: filtered[filtered.length - 1],
          });
        }
        return result;
      })(Array.isArray(resourcesIndex) ? resourcesIndex : []),
    [resourcesIndex],
  );
  const [expandedPaths, setExpandedPaths] = useState(() => new Set());
  return Array.isArray(resourcesIndex) && resourcesIndex.length !== 0 ? (
    <Stack
      as="ul"
      fill="mist"
      padding="3"
      rounded="xl"
      overflow="yAuto"
      scrollbar
      minHeightZero
      fullHeight
    >
      <NodeDepthView
        node={node}
        depth={0}
        expandedPaths={expandedPaths}
        toggle={(folderPath) => {
          setExpandedPaths((previousExpandedPaths) => {
            const set = new Set(previousExpandedPaths);
            if (set.has(folderPath)) {
              set.delete(folderPath);
            } else {
              set.add(folderPath);
            }
            return set;
          });
        }}
      />
    </Stack>
  ) : (
    <Paragraph scale="sm" italic tone="soft" padding="4" layout="center">
      <Trans id="bYVlQk" /* This skill has no bundled files. */ />
    </Paragraph>
  );
}
function SkillResourcesTree({ plugin }) {
  const { _ } = useLingui();
  const length = plugin?.skill?.resourcesIndex?.length || 0;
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
  const [id, setId] = useState("Overview");
  const found = tabList.find((tab) => tab.id === id) || tabList[0];
  return (
    <Column fullHeight minHeightZero>
      <Stack noShrink>
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(selectedTab) => setId(selectedTab.id)}
        />
      </Stack>
      <Stack mt="4" grow minHeightZero overflow="yAuto" scrollbar>
        {found.id === "Overview" ? (
          <PluginSkillOverview plugin={plugin} />
        ) : null}
        {found.id === "Instructions" ? (
          <PluginSkillInstructions plugin={plugin} />
        ) : null}
        {found.id === "Resources" ? <PluginView plugin={plugin} /> : null}
      </Stack>
    </Column>
  );
}
export { SkillResourcesTree };
