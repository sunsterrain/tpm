import { TabBar } from "../ui/TabBar.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { PluginDetailsAndSettingsSection2 as PluginDetailsAndSettingsSection2Import } from "../plugins/PluginDetailsAndSettings.jsx";
import { PluginDetailsAndSettingsSection1 as PluginDetailsAndSettingsSection1Import } from "../plugins/PluginDetailsAndSettings.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChevronRightIconApi as ChevronRightIconApiImport } from "../icons/ChevronRightIcon.jsx";
import { FolderIconApi as FolderIconApiImport } from "../icons/FolderIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { DocumentIconApi as DocumentIconApiImport } from "../icons/DocumentIcon.jsx";
import { TabBarApi as TabBarApiImport } from "../ui/TabBar.jsx";
let SkillResourcesTreeApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  PluginDetailsAndSettingsSection2 = PluginDetailsAndSettingsSection2Import,
  PluginDetailsAndSettingsSection1 = PluginDetailsAndSettingsSection1Import,
  React = ReactImport,
  ChevronRightIconApi = ChevronRightIconApiImport,
  FolderIconApi = FolderIconApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let d = e => {
  let t = e.files.length;
  for (let s of e.dirs.values()) t += d(s);
  return t;
};
function SkillResourcesDirItemView({
  name,
  node,
  depth,
  expanded,
  onToggle
}) {
  let u = d(node);
  return <li data-element-id={"skill-resources-dir-item"} data-element-key={node.path}>
      {<button data-element-id={"skill-resources-dir-toggle-button"} type={"button"} onClick={onToggle} className={"w-full flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 py-1.5 px-1 hover:bg-slate-100 dark:hover:bg-white/5 rounded"} style={{
      paddingInlineStart: `${20 * depth + 4}px`
    }}>
          {[<ChevronRightIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3.5 h-3.5 shrink-0 transition-transform", expanded ? "rotate-90 rtl:-rotate-90" : "")} />, <FolderIcon className={"w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400"} />, <span className={"truncate flex-1 text-start"}>{name}</span>, <span className={"shrink-0 text-xs text-slate-400 dark:text-slate-500 tabular-nums"}>
              {u}
            </span>]}
        </button>}
    </li>;
}
var DocumentIconApi = DocumentIconApiImport;
function FileDepthView({
  file,
  depth
}) {
  return <li>
      {<div className={"w-full flex items-center gap-2.5 text-sm font-mono py-1.5 rounded text-slate-700 dark:text-slate-300"} style={{
      paddingInlineStart: `${20 * depth + 10}px`
    }}>
          {[<DocumentIcon className={"w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500"} />, <span className={"truncate flex-1 text-start"} title={file.path}>
              {file.name}
            </span>, "number" == typeof file.size ? <span className={"shrink-0 text-xs text-slate-500 dark:text-slate-500 tabular-nums"}>
                {(0, ChatUtilitiesApi.formatBytes)(file.size)}
              </span> : null]}
        </div>}
    </li>;
}
function NodeDepthView({
  node,
  depth,
  expandedPaths,
  toggle
}) {
  let i = (0, React.useMemo)(() => [...node.dirs.entries()].sort(([e], [t]) => e.toLowerCase().localeCompare(t.toLowerCase())), [node]),
    l = (0, React.useMemo)(() => [...node.files].sort((e, t) => e.name.toLowerCase().localeCompare(t.name.toLowerCase())), [node]);
  return <ReactJsxRuntime.Fragment>
      {[i.map(([e, n]) => {
      let i = expandedPaths.has(n.path);
      return <div key={n.path}>
              {[<SkillResourcesDirItemView name={e} node={n} depth={depth} expanded={i} onToggle={() => toggle(n.path)} />, i ? <NodeDepthView node={n} depth={depth + 1} expandedPaths={expandedPaths} toggle={toggle} /> : null]}
            </div>;
    }), l.map(e => <FileDepthView file={e} depth={depth} key={e.path} />)]}
    </ReactJsxRuntime.Fragment>;
}
function PluginView({
  plugin
}) {
  let a = plugin?.skill?.resourcesIndex,
    r = (0, React.useMemo)(() => (e => {
      let t = {
        dirs: new Map(),
        files: []
      };
      for (let s of e) {
        if (!s?.path) continue;
        let e = s.path.split("/").filter(Boolean);
        if (0 === e.length) continue;
        let a = t;
        for (let t = 0; t < e.length - 1; t++) {
          let s = e[t];
          a.dirs.has(s) || a.dirs.set(s, {
            dirs: new Map(),
            files: [],
            path: e.slice(0, t + 1).join("/")
          }), a = a.dirs.get(s);
        }
        a.files.push({
          ...s,
          name: e[e.length - 1]
        });
      }
      return t;
    })(Array.isArray(a) ? a : []), [a]),
    [expandedPaths, setExpandedPaths] = (0, React.useState)(() => new Set());
  return Array.isArray(a) && 0 !== a.length ? <ul className={"bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-y-auto custom-scrollbar min-h-0 h-full"}>
      {<NodeDepthView node={r} depth={0} expandedPaths={expandedPaths} toggle={e => {
      setExpandedPaths(t => {
        let s = new Set(t);
        return s.has(e) ? s.delete(e) : s.add(e), s;
      });
    }} />}
    </ul> : <p className={"text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center"}>
      {<LinguiReact.O id={"bYVlQk"} />}
    </p>;
}
var TabBarApi = TabBarApiImport;
SkillResourcesTreeApi = {
  f: function ({
    plugin
  }) {
    let {
        _: i
      } = (0, LinguiReact.z)(),
      l = plugin?.skill?.resourcesIndex?.length || 0,
      o = (0, React.useMemo)(() => {
        let e = [{
          id: "Overview",
          label: i({
            id: "6_dCYd"
          })
        }, {
          id: "Instructions",
          label: i({
            id: "NxHkkp"
          })
        }];
        return l > 0 && e.push({
          id: "Resources",
          label: i({
            id: "Jis3S5",
            values: {
              resourceCount: l
            }
          })
        }), e;
      }, [l, i]),
      [d, c] = (0, React.useState)("Overview"),
      u = o.find(e => e.id === d) || o[0];
    return <div className={"flex flex-col h-full min-h-0"}>
        {[<div className={"shrink-0"}>
            {<TabBar data-element-id={"skills-detail-tab"} tabList={o} selectedTab={u} setSelectedTab={e => c(e.id)} />}
          </div>, <div className={"mt-4 flex-1 min-h-0 overflow-y-auto custom-scrollbar"}>
            {["Overview" === u.id ? <PluginDetailsAndSettingsSection1.f plugin={plugin} /> : null, "Instructions" === u.id ? <PluginDetailsAndSettingsSection2.f plugin={plugin} /> : null, "Resources" === u.id ? <PluginView plugin={plugin} /> : null]}
          </div>]}
      </div>;
  }
};
export { SkillResourcesTreeApi };
