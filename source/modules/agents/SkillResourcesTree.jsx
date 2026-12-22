import { TabBar } from "../ui/TabBar.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import { PluginSkillInstructions } from "../plugins/PluginDetailsAndSettings.jsx";
import { PluginSkillOverview } from "../plugins/PluginDetailsAndSettings.jsx";
import * as React from "react";
import { joinClassNames, formatBytes } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
let callback = (value) => {
  let length = value.files.length;
  for (let item of value.dirs.values()) length += callback(item);
  return length;
};
function SkillResourcesDirItemView({ name, node, depth, expanded, onToggle }) {
  let callbackResult = callback(node);
  return (
    <li data-element-id="skill-resources-dir-item" data-element-key={node.path}>
      <button
        data-element-id="skill-resources-dir-toggle-button"
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 py-1.5 px-1 hover:bg-slate-100 dark:hover:bg-white/5 rounded"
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
        <Text noShrink scale="xs" tone="faint" className="tabular-nums">
          {callbackResult}
        </Text>
      </button>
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
        className="font-mono"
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
          <span className="shrink-0 text-xs text-slate-500 dark:text-slate-500 tabular-nums">
            {formatBytes(file.size)}
          </span>
        ) : null}
      </Row>
    </li>
  );
}
function NodeDepthView({ node, depth, expandedPaths, toggle }) {
  let items = React.useMemo(
      () =>
        [...node.dirs.entries()].sort(([text], [text2]) =>
          text.toLowerCase().localeCompare(text2.toLowerCase()),
        ),
      [node],
    ),
    items2 = React.useMemo(
      () =>
        [...node.files].sort((left, right) =>
          left.name.toLowerCase().localeCompare(right.name.toLowerCase()),
        ),
      [node],
    );
  return (
    <>
      {items.map(([value, value2]) => {
        let expanded = expandedPaths.has(value2.path);
        return (
          <div key={value2.path}>
            <SkillResourcesDirItemView
              name={value}
              node={value2}
              depth={depth}
              expanded={expanded}
              onToggle={() => toggle(value2.path)}
            />
            {expanded ? (
              <NodeDepthView
                node={value2}
                depth={depth + 1}
                expandedPaths={expandedPaths}
                toggle={toggle}
              />
            ) : null}
          </div>
        );
      })}
      {items2.map((item) => (
        <FileDepthView file={item} depth={depth} key={item.path} />
      ))}
    </>
  );
}
function PluginView({ plugin }) {
  let resourcesIndex = plugin?.skill?.resourcesIndex,
    node = React.useMemo(
      () =>
        ((items) => {
          let result = {
            dirs: new Map(),
            files: [],
          };
          for (let item of items) {
            if (!item?.path) continue;
            let filtered = item.path.split("/").filter(Boolean);
            if (filtered.length === 0) continue;
            let value = result;
            for (let index = 0; index < filtered.length - 1; index++) {
              let filteredEntry = filtered[index];
              value.dirs.has(filteredEntry) ||
                value.dirs.set(filteredEntry, {
                  dirs: new Map(),
                  files: [],
                  path: filtered.slice(0, index + 1).join("/"),
                });
              value = value.dirs.get(filteredEntry);
            }
            value.files.push({
              ...item,
              name: filtered[filtered.length - 1],
            });
          }
          return result;
        })(Array.isArray(resourcesIndex) ? resourcesIndex : []),
      [resourcesIndex],
    ),
    [expandedPaths, setExpandedPaths] = React.useState(() => new Set());
  return Array.isArray(resourcesIndex) && resourcesIndex.length !== 0 ? (
    <Stack
      as="ul"
      className="bg-slate-50 dark:bg-white/5"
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
        toggle={(value) => {
          setExpandedPaths((previousExpandedPaths) => {
            let set = new Set(previousExpandedPaths);
            set.has(value) ? set.delete(value) : set.add(value);
            return set;
          });
        }}
      />
    </Stack>
  ) : (
    <Paragraph scale="sm" italic tone="soft" padding="4" layout="center">
      <Trans id="bYVlQk" />
    </Paragraph>
  );
}
function SkillResourcesTree({ plugin }) {
  let { _: _ } = useLingui(),
    length = plugin?.skill?.resourcesIndex?.length || 0,
    tabList = React.useMemo(() => {
      let items = [
        {
          id: "Overview",
          label: _({
            id: "6_dCYd",
          }),
        },
        {
          id: "Instructions",
          label: _({
            id: "NxHkkp",
          }),
        },
      ];
      length > 0 &&
        items.push({
          id: "Resources",
          label: _({
            id: "Jis3S5",
            values: {
              resourceCount: length,
            },
          }),
        });
      return items;
    }, [length, _]),
    [text, setText] = React.useState("Overview"),
    found = tabList.find((item) => item.id === text) || tabList[0];
  return (
    <Column fullHeight minHeightZero>
      <Stack noShrink>
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(value) => setText(value.id)}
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
