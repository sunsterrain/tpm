import { ThemeApi, useSidebarColorHue, ChatUtilitiesApi, SidebarThemeHookApi, ApplicationConstantsApi, useCompactSidebarLine, useFontSize, useContentWidth, LinguiReact } from "../SettingsPanel.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function SettingsAppearanceThemeSelectView({
  isOrg = false,
  onClickChangeSidebarColor
}) {
  let {
      themeMode,
      setThemeMode
    } = (0, ThemeApi.f)(),
    [sidebarColorHue] = useSidebarColorHue(ChatUtilitiesApi.zB),
    [f, g] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
    [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
    [fontSize, setFontSize] = useFontSize("small"),
    [contentWidth, setContentWidth] = useContentWidth(ApplicationConstantsApi.j);
  return <div>
      {<div className={"grid grid-cols-2 items-center justify-start gap-2"}>
          {[<div className={"font-semibold text-sm text-slate-900 dark:text-white"}>
              {<LinguiReact.O id={"rg8lHb"} />}
            </div>, <select data-element-id={"settings-appearance-theme-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={themeMode} onChange={e => {
        setThemeMode(e.target.value);
      }}>
              {[<option value={"light"}>{<LinguiReact.O id={"1njn7W"} />}</option>, <option value={"dark"}>{<LinguiReact.O id={"pvnfJD"} />}</option>, <option value={"system"}>{<LinguiReact.O id={"D-NlUC"} />}</option>]}
            </select>, isOrg ? null : <ReactJsxRuntime.Fragment>
                {[<div className={"font-semibold text-sm text-slate-900 dark:text-white"}>
                    {<LinguiReact.O id={"NZBPIj"} />}
                  </div>, <div className={"flex items-center gap-3"}>
                    {[<select data-element-id={"settings-appearance-sidebar-theme-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={f} onChange={e => {
            g(e.target.value);
          }}>
                        {[<option value={ApplicationConstantsApi.$}>{<LinguiReact.O id={"2ClEZq"} />}</option>, <option value={"always-dark"}>
                            {<LinguiReact.O id={"WLnQil"} />}
                          </option>]}
                      </select>, isOrg ? null : <div className={"flex items-center gap-2 shrink-0"}>
                          {<button data-element-id={"settings-appearance-sidebar-color-button"} onClick={() => {
              onClickChangeSidebarColor();
            }} style={{
              background: (0, ChatUtilitiesApi.hueToColor)({
                hue: sidebarColorHue,
                level: 20
              })
            }} className={"w-10 h-10 block rounded-lg border-0 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"} />}
                        </div>]}
                  </div>]}
              </ReactJsxRuntime.Fragment>, <div className={"font-semibold text-sm text-slate-900 dark:text-white"}>
              {<LinguiReact.O id={"qqeojV"} />}
            </div>, <select data-element-id={"settings-appearance-sidebar-density-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={compactSidebarLine ? "1" : ""} onChange={e => {
        setCompactSidebarLine("1" === e.target.value);
      }}>
              {[<option value={""}>{<LinguiReact.O id={"ovBPCi"} />}</option>, <option value={"1"}>{<LinguiReact.O id={"9S4Fiy"} />}</option>]}
            </select>, <div className={"font-semibold text-sm text-slate-900 dark:text-white"}>
              {<LinguiReact.O id={"q3il6U"} />}
            </div>, <select data-element-id={"settings-appearance-font-size-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={fontSize} onChange={e => {
        setFontSize(e.target.value.toLowerCase());
      }}>
              {[<option value={"small"}>{<LinguiReact.O id={"4Revpc"} />}</option>, <option value={"medium"}>{<LinguiReact.O id={"agPptk"} />}</option>, <option value={"large"}>{<LinguiReact.O id={"k7rCa_"} />}</option>, <option value={"extra"}>{<LinguiReact.O id={"vp6Yr4"} />}</option>, <option value={"2extra"}>{<LinguiReact.O id={"tIa0nY"} />}</option>]}
            </select>, <div className={"font-semibold text-sm text-slate-900 dark:text-white"}>
              {<LinguiReact.O id={"OkoORa"} />}
            </div>, <select data-element-id={"settings-appearance-content-width-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={contentWidth} onChange={e => {
        setContentWidth(Number(e.target.value) || ApplicationConstantsApi.j);
      }}>
              {[<option value={"0"}>{<LinguiReact.O id={"TJBHlP"} />}</option>, <option value={"1000"}>{<LinguiReact.O id={"eXdID6"} />}</option>, <option value={"9999"}>{<LinguiReact.O id={"OwIqiD"} />}</option>]}
            </select>]}
        </div>}
    </div>;
}
