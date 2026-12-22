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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { SuccessButtonSmall } from "../components/common/SuccessButtonSmall.jsx";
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
          <Stack
            layout="row"
            align="center"
            justify="between"
            wrapItems
            gap="4"
          >
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="4"
              shrinkNone
            >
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
                <button
                  data-element-id="agents-store-clear-selection-button"
                  onClick={() => {
                    setItems4([]);
                  }}
                  className="text-blue-600 dark:text-blue-500 font-semibold hover:underline"
                >
                  <Trans
                    id="UK3fsk"
                    values={{
                      0: items4.length,
                    }}
                  />
                </button>
              ) : null}
            </Stack>
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="2"
              className="whitespace-nowrap"
            >
              <button
                data-element-id="agents-store-install-selected-button"
                onClick={() => {
                  onSelected(items4);
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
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
              </button>
              <button
                data-element-id="agents-store-cancel-selection-button"
                onClick={() => {
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
              >
                <span>
                  <Trans id="OfhWJH" />
                </span>
              </button>
            </Stack>
          </Stack>
        ) : (
          <Stack
            layout="row"
            align="center"
            justify="between"
            gap="2"
            wrapItems
          >
            {matches ? (
              <Stack
                layout="row"
                align="center"
                justify="center"
                gap="4"
                className="whitespace-nowrap"
              >
                <Button
                  data-element-id="agents-store-select-multiple-button"
                  onClick={() => setFlag(true)}
                  className="text-blue-600 dark:text-blue-500"
                  weight="semibold"
                  extraClassName="hover:underline"
                  layout="rowCenter"
                  gap="2"
                >
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" />
                </Button>
              </Stack>
            ) : null}
            <input
              data-element-id="agents-store-search-input"
              type="search"
              className="ms-auto px-3 py-2 border border-gray-300 dark:border-white/20 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700  disabled:text-gray-500 w-full sm:w-auto"
              placeholder={_({
                id: "NQ-qi8",
              })}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </Stack>
        )}
        <Stack overflow="auto" my="2" container>
          {value && 0 === items2.length ? (
            <div className="text-center text-gray-500">
              <Trans id="pvU-A0" />
            </div>
          ) : null}
          <Stack my="4" space="8">
            {items3.map((item) => (
              <div
                className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                id={item.id}
                key={item.id}
              >
                <Stack className="text-2xl" weight="semibold" mb="4">
                  {item.title}
                </Stack>
                <Stack
                  layout="grid"
                  columns="1"
                  gap="4"
                  columnsAt750="2"
                  columnsAt1000="3"
                  columnsAt1500="4"
                >
                  {item.data.map((item2) => (
                    <div
                      className="rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group"
                      key={item2.id}
                    >
                      <Stack
                        layout="row"
                        align="center"
                        justify="between"
                        overflow="hidden"
                      >
                        <Stack
                          padding="4"
                          layout="row"
                          align="center"
                          justify="start"
                          gap="2"
                          fullWidth
                        >
                          <Stack shrinkNone>
                            <ResolvedImageAndCharacterAvatar
                              character={item2}
                              size="medium"
                            />
                          </Stack>
                          <Stack fullWidth>
                            <Stack
                              layout="row"
                              align="center"
                              justify="start"
                              gap="1"
                              wrapItems
                            >
                              <Stack weight="semibold">{item2.title}</Stack>
                            </Stack>
                            <Stack
                              weight="normal"
                              textSize="xs"
                              className="text-gray-500 line-clamp-2"
                              mt="1"
                            >
                              {item2.description}
                            </Stack>
                          </Stack>
                        </Stack>
                        <Stack padding="4">
                          {installedIDs.includes(item2.id) ? (
                            <Stack
                              layout="row"
                              align="center"
                              justify="center"
                              gap="2"
                              textSize="sm"
                            >
                              <CheckIcon className="text-green-500" />
                            </Stack>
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
                            <SuccessButtonSmall
                              data-element-id="agents-store-agent-install-button"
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
                            </SuccessButtonSmall>
                          )}
                        </Stack>
                      </Stack>
                    </div>
                  ))}
                </Stack>
              </div>
            ))}
          </Stack>
        </Stack>
      </div>
    </div>
  );
}
