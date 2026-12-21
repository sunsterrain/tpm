import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Agents.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  sortAgentCategories,
} from "../agents/BuiltInAgentRegistry.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { AgentsStoreClearSelectionButton } from "../components/buttons/AgentsStoreClearSelectionButton.jsx";
import { AgentsStoreInstallSelectedButton } from "../components/buttons/AgentsStoreInstallSelectedButton.jsx";
import { AgentsStoreCancelSelectionButton } from "../components/buttons/AgentsStoreCancelSelectionButton.jsx";
import { AgentsStoreSelectMultipleButton } from "../components/buttons/AgentsStoreSelectMultipleButton.jsx";
import { AgentsStoreSearchInput } from "../components/forms/AgentsStoreSearchInput.jsx";
import { ResponsiveCardGrid } from "../components/layout/Grid.jsx";
import { AgentsStoreAgentInstallButton } from "../components/buttons/AgentsStoreAgentInstallButton.jsx";
export function AgentsStoreSelectAllCheckboxView({ onSelected, installedIDs }) {
  let { _: _ } = useLingui(),
    items = React.useMemo(() => getBuiltInAgents(), []),
    [value, setValue] = React.useState(""),
    debouncedValue = useDebouncedValue(value, 300),
    items2 = React.useMemo(
      () => filterAgentsBySearch(items, debouncedValue),
      [debouncedValue, items],
    ),
    items3 = React.useMemo(() => {
      let total = items2.reduce((accumulator, item) => {
        (item.categories || []).forEach((item2) => {
          let found = accumulator.find((item3) => item3.id === item2);
          if (!found) {
            found = {
              id: item2,
              title: item2,
              data: [],
            };
            accumulator.push(found);
          }
          found.data.push(item);
        });
        return accumulator;
      }, []);
      return sortAgentCategories(total.filter((item) => item.data.length > 0));
    }, [items2]),
    [items4, setItems4] = React.useState([]),
    [flag, setFlag] = React.useState(false),
    length = items4.length,
    filtered = items.filter((item) => !installedIDs.includes(item.id)),
    matches = filtered.length > 0;
  return (
    <div>
      <div>
        {flag ? (
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center justify-center gap-4 flex-shrink-0">
              <LabeledCheckbox
                data-element-id="agents-store-select-all-checkbox"
                checked={items4?.length === filtered.length}
                onChange={() => {
                  items4?.length === filtered.length
                    ? setItems4([])
                    : setItems4(filtered.map((item) => item.id));
                }}
                label={_({
                  id: "mCB6Je",
                })}
              />
              {items4.length ? (
                <AgentsStoreClearSelectionButton
                  onClick={() => {
                    setItems4([]);
                  }}
                >
                  <Trans
                    id="UK3fsk"
                    values={{
                      0: items4.length,
                    }}
                  />
                </AgentsStoreClearSelectionButton>
              ) : null}
            </div>
            <div className=" flex items-center justify-center gap-2 whitespace-nowrap">
              <AgentsStoreInstallSelectedButton
                onClick={() => {
                  onSelected(items4);
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
                disabled={0 === items4.length}
              >
                →
                <span>
                  <Trans
                    id="FSjswo"
                    values={{
                      selectedCount: length,
                    }}
                  />
                </span>
              </AgentsStoreInstallSelectedButton>
              <AgentsStoreCancelSelectionButton
                onClick={() => {
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
              >
                <span>
                  <Trans id="OfhWJH" />
                </span>
              </AgentsStoreCancelSelectionButton>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {matches ? (
              <div className="flex items-center justify-center gap-4 whitespace-nowrap">
                <AgentsStoreSelectMultipleButton onClick={() => setFlag(true)}>
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" />
                </AgentsStoreSelectMultipleButton>
              </div>
            ) : null}
            <AgentsStoreSearchInput
              type="search"
              placeholder={_({
                id: "NQ-qi8",
              })}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </div>
        )}
        <div className="overflow-auto my-2 @container">
          {value && 0 === items2.length ? (
            <div className="text-center text-gray-500">
              <Trans id="pvU-A0" />
            </div>
          ) : null}
          <div className="my-4 space-y-8">
            {items3.map((item) => (
              <div
                className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                id={item.id}
                key={item.id}
              >
                <div className="text-2xl font-semibold mb-4">{item.title}</div>
                <ResponsiveCardGrid>
                  {item.data.map((item2) => (
                    <div
                      className="rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group"
                      key={item2.id}
                    >
                      <div className="flex items-center justify-between overflow-hidden">
                        <div className="p-4 flex items-center justify-start gap-2 w-full">
                          <div className="flex-shrink-0">
                            <ResolvedImageAndCharacterAvatar
                              character={item2}
                              size="medium"
                            />
                          </div>
                          <div className="w-full">
                            <div className="flex items-center justify-start gap-1 flex-wrap">
                              <div className="font-semibold">{item2.title}</div>
                            </div>
                            <div className="font-normal text-xs text-gray-500 line-clamp-2 mt-1">
                              {item2.description}
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          {installedIDs.includes(item2.id) ? (
                            <div className="flex items-center justify-center gap-2 text-sm">
                              <CheckIcon className="text-green-500" />
                            </div>
                          ) : flag ? (
                            <LabeledCheckbox
                              data-element-id="agents-store-agent-checkbox"
                              data-element-key={item2.id}
                              checked={items4.includes(item2.id)}
                              onChange={() => {
                                items4.includes(item2.id)
                                  ? setItems4((previousItems4) =>
                                      previousItems4.filter(
                                        (item3) => item3 !== item2.id,
                                      ),
                                    )
                                  : setItems4((previousItems4) => [
                                      ...previousItems4,
                                      item2.id,
                                    ]);
                              }}
                            />
                          ) : (
                            <AgentsStoreAgentInstallButton
                              data-element-key={item2.id}
                              onClick={() => {
                                onSelected([item2.id]);
                                setItems4([]);
                              }}
                              data-tooltip-id="global"
                              data-tooltip-content={_({
                                id: "TKQ7K-",
                              })}
                            >
                              <PlusIcon />
                            </AgentsStoreAgentInstallButton>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </ResponsiveCardGrid>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
