import { UserFilledIcon } from "./icons/UserFilledIcon.jsx";
import { TabBar } from "./ui/TabBar.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { GlobeIcon } from "./icons/GlobeIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ConfigurableToggleSwitchApi as ConfigurableToggleSwitchApiImport } from "./ui/ConfigurableToggleSwitch.jsx";
import { ChatbotIconApi as ChatbotIconApiImport } from "./icons/ChatbotIcon.jsx";
import { MemoryDetailDialogSection1 as MemoryDetailDialogSection1Import } from "./agents/MemoryDetailDialog.jsx";
import { GlobeIconApi as GlobeIconApiImport } from "./icons/GlobeIcon.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection5 as MemoryCommandRuntimeSection5Import } from "./agents/MemoryCommandRuntime.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { DialogApi as DialogApiImport } from "./Dialog.jsx";
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "./ui/ConfirmationButton.jsx";
import { MemoryDetailDialogApi as MemoryDetailDialogApiImport } from "./agents/MemoryDetailDialog.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { SessionApi as SessionApiImport } from "./Session.jsx";
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["formatDistanceToNow"]
};
import { UserCharactersHookApi as UserCharactersHookApiImport } from "./agents/UserCharactersHook.jsx";
import { SessionSection1 as SessionSection1Import } from "./Session.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { SearchInputApi as SearchInputApiImport } from "./ui/SearchInput.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "./ui/PrefixedSelect.jsx";
import { MemoryCommandRuntimeSection3 as MemoryCommandRuntimeSection3Import } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection4 as MemoryCommandRuntimeSection4Import } from "./agents/MemoryCommandRuntime.jsx";
import { ExamplesFolderLocalizationApi as ExamplesFolderLocalizationApiImport } from "./chat/ExamplesFolderLocalization.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { TabBarApi as TabBarApiImport } from "./ui/TabBar.jsx";
import { BookmarkRibbonIconSection1 as BookmarkRibbonIconSection1Import } from "./icons/BookmarkRibbonIcon.jsx";
import { UserFilledIconApi as UserFilledIconApiImport } from "./icons/UserFilledIcon.jsx";
let MemoriesApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ConfigurableToggleSwitchApi = ConfigurableToggleSwitchApiImport;
var ChatbotIconApi = ChatbotIconApiImport;
var MemoryDetailDialogSection1 = MemoryDetailDialogSection1Import;
var GlobeIconApi = GlobeIconApiImport;
MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import;
var LocalStateApi = LocalStateApiImport;
let useMemorySettings = (0, LocalStateApi.f)("useMemorySettings");
import { SettingsMemoryGlobalToggleView } from "./MemoriesParts/SettingsMemoryGlobalToggleView.jsx";
var DialogApi = DialogApiImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var MemoryDetailDialogApi = MemoryDetailDialogApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var SessionApi = SessionApiImport;
var DateFns = DateFnsImport;
var UserCharactersHookApi = UserCharactersHookApiImport;
var SessionSection1 = SessionSection1Import;
var React = ReactImport;
var SearchInputApi = SearchInputApiImport;
var PrefixedSelectApi = PrefixedSelectApiImport;
var MemoryCommandRuntimeSection3 = MemoryCommandRuntimeSection3Import;
var MemoryCommandRuntimeSection4 = MemoryCommandRuntimeSection4Import;
var ExamplesFolderLocalizationApi = ExamplesFolderLocalizationApiImport;
let useDeletedMemoryIDs = (0, LocalStateApi.f)("useDeletedMemoryIDs");
let useFolderList = (0, LocalStateApi.f)("useFolderList");
let C = "global";
let D = "agent";
let S = "project";
let I = {
  global: {
    Icon: GlobeIcon,
    className: "bg-green-50 text-green-500 dark:bg-green-500/10"
  },
  agent: {
    Icon: ChatbotIcon,
    className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400"
  },
  project: {
    Icon: MemoryDetailDialogSection1.f,
    className: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
  }
};
let T = e => "global" === e ? LinguiCore.f._({
  id: "2GT3Hf"
}) : "agent" === e ? LinguiCore.f._({
  id: "iEQQyu"
}) : "project" === e ? LinguiCore.f._({
  id: "e0NrBM"
}) : e;
import { MemorySearchInputView } from "./MemoriesParts/MemorySearchInputView.jsx";
var ThemedButtonApi = ThemedButtonApiImport;
var TabBarApi = TabBarApiImport;
var BookmarkRibbonIconSection1 = BookmarkRibbonIconSection1Import;
var UserFilledIconApi = UserFilledIconApiImport;
let useMemorySettings2 = (0, LocalStateApi.f)("useMemorySettings");
MemoriesApi = {
  default: function () {
    let e = (0, React.useMemo)(() => [{
        id: "saved",
        label: LinguiCore.f._({
          id: "4MnNRi"
        })
      }, {
        id: "settings",
        label: LinguiCore.f._({
          id: "Tz0i8g"
        })
      }], []),
      [selectedTab, setSelectedTab] = (0, React.useState)(e[0]),
      [r, d] = (0, React.useState)(false),
      [memorySettings2, setMemorySettings2] = useMemorySettings2({
        ...MemoryCommandRuntimeSection5.l
      }),
      {
        userMemories
      } = (0, SessionSection1.f)(),
      f = {
        ...MemoryCommandRuntimeSection5.l,
        ...(memorySettings2 || {})
      },
      u = f.enableGlobal || f.enableAgent || f.enableProject,
      b = !u && !userMemories?.length,
      j = b && "saved" === selectedTab.id,
      g = () => {
        setMemorySettings2(e => ({
          ...MemoryCommandRuntimeSection5.l,
          ...(e || {}),
          enableGlobal: true,
          enableAgent: true,
          enableProject: true
        })), setSelectedTab(e.find(e => "settings" === e.id));
      };
    return <div className={"h-screen overflow-y-auto"}>
        {[<div className={"w-full min-h-full flex flex-col px-6 pt-6 pb-6"}>
            {[<div className={"flex sm:flex-row flex-col items-start justify-between gap-2 w-full"}>
                {[<div>
                    {[<h2 className={"text-3xl font-bold"}>
                        {<LinguiReact.O id={"v8o-Rn"} />}
                      </h2>, <div className={"text-gray-500 text-sm mt-2 max-w-2xl"}>
                        {<LinguiReact.O id={"0x5sXY"} />}
                      </div>]}
                  </div>, <ThemedButton data-element-id={"memory-guide-button"} onClick={() => d(true)} theme={"blue"} className={"whitespace-nowrap"}>
                    {<span>{<LinguiReact.O id={"8AULTO"} />}</span>}
                  </ThemedButton>]}
              </div>, j ? null : <TabBar data-element-id={"memory-tab"} className={"mt-4"} tabList={e} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />, <div className={j ? "w-full mt-6 flex-grow flex" : "w-full max-w-[800px] mt-6 flex-grow"}>
                {"settings" === selectedTab.id ? <SettingsMemoryGlobalToggleView /> : b ? <div className={"w-full flex-grow flex flex-col items-center justify-center text-center px-4 py-10"}>
                    {[<div className={"w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center"}>
                        {<BookmarkRibbonIconSection1.f className={"w-10 h-10"} />}
                      </div>, <h3 className={"mt-5 text-xl font-semibold"}>
                        {<LinguiReact.O id={"xxjzWm"} />}
                      </h3>, <p className={"mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400"}>
                        {<LinguiReact.O id={"PCtX1b"} />}
                      </p>, <ThemedButton data-element-id={"memory-enable-button"} className={"mt-5"} onClick={g}>
                        {<LinguiReact.O id={"Vhf_iw"} />}
                      </ThemedButton>]}
                  </div> : <MemorySearchInputView />}
              </div>]}
          </div>, <DialogApi.f data-element-id={"memory-guide-dialog"} open={r} setOpen={d} showCloseButton={false} max2={true}>
            {<div className={"@container space-y-6 antialiased @[600px]:space-y-8"}>
                {[<div className={"text-center font-semibold text-2xl"}>
                    {<LinguiReact.O id={"WB5-dc"} />}
                  </div>, <div className={"rounded-2xl bg-slate-50 p-4 text-base dark:bg-white/5 @[600px]:p-5"}>
                    {<div className={"flex items-start gap-3"}>
                        {[<div className={"mt-0.5 shrink-0 rounded-full bg-blue-600 p-1.5 text-white"}>
                            {<BookmarkRibbonIconSection1.f className={"w-4 h-4"} />}
                          </div>, <div className={"min-w-0 space-y-1.5"}>
                            {[<p className={"text-lg font-semibold"}>
                                {<LinguiReact.O id={"mtJyb2"} />}
                              </p>, <p className={"max-w-4xl text-slate-600 dark:text-slate-400"}>
                                {<LinguiReact.O id={"bBae9-"} />}
                              </p>]}
                          </div>]}
                      </div>}
                  </div>, <div className={"space-y-3 text-base @[600px]:space-y-4"}>
                    {[<p className={"text-lg font-semibold"}>
                        {<LinguiReact.O id={"lVnbh6"} />}
                      </p>, <div className={"grid grid-cols-1 gap-3 @[600px]:grid-cols-3 @[600px]:gap-4"}>
                        {[<div className={"rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5"}>
                            {[<img src={"/assets/memory/global-memory.svg"} alt={""} className={"w-full object-contain @[380px]:order-2"} aria-hidden={"true"} />, <div className={"min-w-0"}>
                                {[<p className={"mt-3 font-semibold @[380px]:mt-0 @[600px]:mt-3"}>
                                    {<LinguiReact.O id={"MqHdML"} />}
                                  </p>, <p className={"mt-1 text-sm text-slate-600 dark:text-slate-400"}>
                                    {<LinguiReact.O id={"XrtzXD"} />}
                                  </p>]}
                              </div>]}
                          </div>, <div className={"rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5"}>
                            {[<img src={"/assets/memory/agent-memory.svg"} alt={""} className={"w-full object-contain @[380px]:order-2"} aria-hidden={"true"} />, <div className={"min-w-0"}>
                                {[<p className={"mt-3 font-semibold @[380px]:mt-0 @[600px]:mt-3"}>
                                    {<LinguiReact.O id={"Ly46Ke"} />}
                                  </p>, <p className={"mt-1 text-sm text-slate-600 dark:text-slate-400"}>
                                    {<LinguiReact.O id={"5YWVdq"} />}
                                  </p>]}
                              </div>]}
                          </div>, <div className={"rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5"}>
                            {[<img src={"/assets/memory/project-memory.svg"} alt={""} className={"w-full object-contain @[380px]:order-2"} aria-hidden={"true"} />, <div className={"min-w-0"}>
                                {[<p className={"mt-3 font-semibold @[380px]:mt-0 @[600px]:mt-3"}>
                                    {<LinguiReact.O id={"S57Hbx"} />}
                                  </p>, <p className={"mt-1 text-sm text-slate-600 dark:text-slate-400"}>
                                    {<LinguiReact.O id={"K9eg3N"} />}
                                  </p>]}
                              </div>]}
                          </div>]}
                      </div>]}
                  </div>, <div className={"rounded-2xl bg-slate-50 p-4 text-base dark:bg-white/5 @[600px]:p-5"}>
                    {<div className={"flex items-start gap-3"}>
                        {[<div className={"mt-0.5 shrink-0 rounded-full bg-emerald-600 p-1.5 text-white"}>
                            {<UserFilledIcon className={"h-4 w-4"} aria-hidden={"true"} />}
                          </div>, <div className={"min-w-0 space-y-1.5"}>
                            {[<p className={"text-lg font-semibold"}>
                                {<LinguiReact.O id={"i2Hs-t"} />}
                              </p>, <p className={"text-slate-600 dark:text-slate-400"}>
                                {<LinguiReact.O id={"vn-1xP"} />}
                              </p>]}
                          </div>]}
                      </div>}
                  </div>, u ? null : <div className={"border-t border-slate-200 pt-5 text-center dark:border-slate-700 @[600px]:pt-6"}>
                      {<ThemedButton data-element-id={"memory-guide-enable-button"} onClick={() => {
              g(), d(false);
            }}>
                          {<LinguiReact.O id={"Vhf_iw"} />}
                        </ThemedButton>}
                    </div>]}
              </div>}
          </DialogApi.f>]}
      </div>;
  }
};
export { MemoriesApi };
export { useMemorySettings, MemoryCommandRuntimeSection5, ConfigurableToggleSwitchApi, GlobeIconApi, LinguiCore, ChatbotIconApi, MemoryDetailDialogSection1, SessionSection1, useDeletedMemoryIDs, SessionApi, UserCharactersHookApi, useFolderList, ChatRuntimeContextApi, ExamplesFolderLocalizationApi, MemoryCommandRuntimeSection4, C, D, S, MemoryCommandRuntimeSection3, T, SearchInputApi, PrefixedSelectApi, DateFns, I, LinguiReact, ConfirmationButtonApi, MemoryDetailDialogApi };
