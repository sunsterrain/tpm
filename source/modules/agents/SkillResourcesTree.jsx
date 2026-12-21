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
let d = (e) => {
  let t = e.files.length;
  for (let s of e.dirs.values()) t += d(s);
  return t;
};
function SkillResourcesDirItemView({ name, node, depth, expanded, onToggle }) {
  let u = d(node);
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
        <span className="truncate flex-1 text-start">{name}</span>
        <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500 tabular-nums">
          {u}
        </span>
      </button>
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
  let i = React.useMemo(
      () =>
        [...node.dirs.entries()].sort(([e], [t]) =>
          e.toLowerCase().localeCompare(t.toLowerCase()),
        ),
      [node],
    ),
    l = React.useMemo(
      () =>
        [...node.files].sort((e, t) =>
          e.name.toLowerCase().localeCompare(t.name.toLowerCase()),
        ),
      [node],
    );
  return (
    <ReactJsxRuntime.Fragment>
      {i.map(([e, n]) => {
        let i = expandedPaths.has(n.path);
        return (
          <div key={n.path}>
            <SkillResourcesDirItemView
              name={e}
              node={n}
              depth={depth}
              expanded={i}
              onToggle={() => toggle(n.path)}
            />
            {i ? (
              <NodeDepthView
                node={n}
                depth={depth + 1}
                expandedPaths={expandedPaths}
                toggle={toggle}
              />
            ) : null}
          </div>
        );
      })}
      {l.map((e) => (
        <FileDepthView file={e} depth={depth} key={e.path} />
      ))}
    </ReactJsxRuntime.Fragment>
  );
}
function PluginView({ plugin }) {
  let a = plugin?.skill?.resourcesIndex,
    r = React.useMemo(
      () =>
        ((e) => {
          let t = {
            dirs: new Map(),
            files: [],
          };
          for (let s of e) {
            if (!s?.path) continue;
            let e = s.path.split("/").filter(Boolean);
            if (0 === e.length) continue;
            let a = t;
            for (let t = 0; t < e.length - 1; t++) {
              let s = e[t];
              a.dirs.has(s) ||
                a.dirs.set(s, {
                  dirs: new Map(),
                  files: [],
                  path: e.slice(0, t + 1).join("/"),
                });
              a = a.dirs.get(s);
            }
            a.files.push({
              ...s,
              name: e[e.length - 1],
            });
          }
          return t;
        })(Array.isArray(a) ? a : []),
      [a],
    ),
    [expandedPaths, setExpandedPaths] = React.useState(() => new Set());
  return Array.isArray(a) && 0 !== a.length ? (
    <ul className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-y-auto custom-scrollbar min-h-0 h-full">
      <NodeDepthView
        node={r}
        depth={0}
        expandedPaths={expandedPaths}
        toggle={(e) => {
          setExpandedPaths((t) => {
            let s = new Set(t);
            s.has(e) ? s.delete(e) : s.add(e);
            return s;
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
  let { _: i } = useLingui(),
    l = plugin?.skill?.resourcesIndex?.length || 0,
    o = React.useMemo(() => {
      let e = [
        {
          id: "Overview",
          label: i({
            id: "6_dCYd",
          }),
        },
        {
          id: "Instructions",
          label: i({
            id: "NxHkkp",
          }),
        },
      ];
      l > 0 &&
        e.push({
          id: "Resources",
          label: i({
            id: "Jis3S5",
            values: {
              resourceCount: l,
            },
          }),
        });
      return e;
    }, [l, i]),
    [d, c] = React.useState("Overview"),
    u = o.find((e) => e.id === d) || o[0];
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="shrink-0">
        <TabBar
          data-element-id="skills-detail-tab"
          tabList={o}
          selectedTab={u}
          setSelectedTab={(e) => c(e.id)}
        />
      </div>
      <div className="mt-4 flex-1 min-h-0 overflow-y-auto custom-scrollbar">
        {"Overview" === u.id ? <PluginSkillOverview plugin={plugin} /> : null}
        {"Instructions" === u.id ? (
          <PluginSkillInstructions plugin={plugin} />
        ) : null}
        {"Resources" === u.id ? <PluginView plugin={plugin} /> : null}
      </div>
    </div>
  );
}
export { SkillResourcesTree };
