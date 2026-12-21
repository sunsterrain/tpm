import { TabBar } from "../ui/TabBar.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import { PluginSkillInstructions } from "../plugins/PluginDetailsAndSettings.jsx";
import { PluginSkillOverview } from "../plugins/PluginDetailsAndSettings.jsx";
import * as React from "react";
import { joinClassNames, formatBytes } from "../ChatUtilities.jsx";
import { SkillResourcesDirToggleButton } from "../components/buttons/SkillResourcesDirToggleButton.jsx";
let callback = (value) => {
  let length = value.files.length;
  for (let item of value.dirs.values()) length += callback(item);
  return length;
};
function SkillResourcesDirItemView({ name, node, depth, expanded, onToggle }) {
  let callbackResult = callback(node);
  return (
    <li data-element-id="skill-resources-dir-item" data-element-key={node.path}>
      <SkillResourcesDirToggleButton
        type="button"
        onClick={onToggle}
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
        <span className="truncate flex-1 text-start">{name}</span>
        <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500 tabular-nums">
          {callbackResult}
        </span>
      </SkillResourcesDirToggleButton>
    </li>
  );
}
function FileDepthView({ file, depth }) {
  return (
    <li>
      <div
        className="w-full flex items-center gap-2.5 text-sm font-mono py-1.5 rounded text-slate-700 dark:text-slate-300"
        style={{
          paddingInlineStart: `${20 * depth + 10}px`,
        }}
      >
        <DocumentIcon className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500" />
        <span className="truncate flex-1 text-start" title={file.path}>
          {file.name}
        </span>
        {"number" == typeof file.size ? (
          <span className="shrink-0 text-xs text-slate-500 dark:text-slate-500 tabular-nums">
            {formatBytes(file.size)}
          </span>
        ) : null}
      </div>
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
    <ReactJsxRuntime.Fragment>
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
    </ReactJsxRuntime.Fragment>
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
            if (0 === filtered.length) continue;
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
  return Array.isArray(resourcesIndex) && 0 !== resourcesIndex.length ? (
    <ul className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-y-auto custom-scrollbar min-h-0 h-full">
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
    </ul>
  ) : (
    <p className="text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center">
      <Trans id="bYVlQk" />
    </p>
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
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0">
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(value) => setText(value.id)}
        />
      </div>
      <div className="mt-4 flex-1 min-h-0 overflow-y-auto custom-scrollbar">
        {"Overview" === found.id ? (
          <PluginSkillOverview plugin={plugin} />
        ) : null}
        {"Instructions" === found.id ? (
          <PluginSkillInstructions plugin={plugin} />
        ) : null}
        {"Resources" === found.id ? <PluginView plugin={plugin} /> : null}
      </div>
    </div>
  );
}
export { SkillResourcesTree };
