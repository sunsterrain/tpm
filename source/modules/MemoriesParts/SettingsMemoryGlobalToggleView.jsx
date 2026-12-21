import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useMemorySettings } from "../Memories.jsx";
import { FolderFilledIcon } from "../agents/MemoryDetailDialog.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
export function SettingsMemoryGlobalToggleView() {
  let [memorySettings, setMemorySettings] = useMemorySettings({
      ...DEFAULT_MEMORY_SETTINGS,
    }),
    options = {
      ...DEFAULT_MEMORY_SETTINGS,
      ...(memorySettings || {}),
    },
    callback = (value) => {
      setMemorySettings((previousMemorySettings) => ({
        ...DEFAULT_MEMORY_SETTINGS,
        ...(previousMemorySettings || {}),
        ...value,
      }));
    };
  return (
    <Stack space="4">
      <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 sm:p-5">
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-x-4 sm:grid-cols-[minmax(0,1fr),20rem]">
          <div className="min-w-0 self-start">
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-global-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <GlobeIcon
                    className="h-6 w-6 shrink-0 text-green-500"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "MqHdML",
                    })}
                  </div>
                </div>
              }
              enabled={options.enableGlobal}
              setEnabled={(value) =>
                callback({
                  enableGlobal: value,
                })
              }
            />
            <div className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400">
              {i18n._({
                id: "Rx6gcY",
              })}
            </div>
          </div>
          <div className="mt-4 sm:mt-0 flex h-36 w-full sm:w-[20rem] shrink-0 items-center justify-center rounded-xl bg-blue-50/70 px-2 dark:bg-blue-500/10">
            <img
              src="/assets/memory/global-memory.svg"
              alt={""}
              className="h-full w-full object-contain"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 sm:p-5">
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-x-4 sm:grid-cols-[minmax(0,1fr),20rem]">
          <div className="min-w-0 self-start">
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-agent-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <ChatbotIcon
                    className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "Ly46Ke",
                    })}
                  </div>
                </div>
              }
              enabled={options.enableAgent}
              setEnabled={(value) =>
                callback({
                  enableAgent: value,
                })
              }
            />
            <div className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400">
              {i18n._({
                id: "Ha1Lvj",
              })}
            </div>
          </div>
          <div className="mt-4 sm:mt-0 flex h-36 w-full sm:w-[20rem] shrink-0 items-center justify-center rounded-xl bg-purple-50/70 px-2 dark:bg-purple-500/10">
            <img
              src="/assets/memory/agent-memory.svg"
              alt={""}
              className="h-full w-full object-contain"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 sm:p-5">
        <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-x-4 sm:grid-cols-[minmax(0,1fr),20rem]">
          <div className="min-w-0 self-start">
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-project-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <FolderFilledIcon
                    className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "S57Hbx",
                    })}
                  </div>
                </div>
              }
              enabled={options.enableProject}
              setEnabled={(value) =>
                callback({
                  enableProject: value,
                })
              }
            />
            <div className="mt-2 text-sm font-normal text-slate-600 dark:text-slate-400">
              {i18n._({
                id: "EN3KdA",
              })}
            </div>
          </div>
          <div className="mt-4 sm:mt-0 flex h-36 w-full sm:w-[20rem] shrink-0 items-center justify-center rounded-xl bg-amber-50/70 px-2 dark:bg-amber-500/10">
            <img
              src="/assets/memory/project-memory.svg"
              alt={""}
              className="h-full w-full object-contain"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Stack>
  );
}
