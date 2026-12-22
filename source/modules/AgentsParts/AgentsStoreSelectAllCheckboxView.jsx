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
import { Field } from "../components/ui/Field.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
                <Button
                  data-element-id="agents-store-clear-selection-button"
                  onClick={() => {
                    setItems4([]);
                  }}
                  variant="linkAuto"
                  weight="semibold"
                >
                  <Trans
                    id="UK3fsk"
                    values={{
                      0: items4.length,
                    }}
                  />
                </Button>
              ) : null}
            </Stack>
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="2"
              className="whitespace-nowrap"
            >
              <Button
                data-element-id="agents-store-install-selected-button"
                onClick={() => {
                  onSelected(items4);
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
                variant="success"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="cozy"
                disabled={items4.length === 0}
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
              </Button>
              <Button
                data-element-id="agents-store-cancel-selection-button"
                onClick={() => {
                  setItems4([]);
                  setFlag(false);
                }}
                type="submit"
                variant="danger"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="cozy"
              >
                <span>
                  <Trans id="OfhWJH" />
                </span>
              </Button>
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
                  variant="linkAuto"
                  weight="semibold"
                  layout="rowCenter"
                  gap="2"
                >
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" />
                </Button>
              </Stack>
            ) : null}
            <Field
              data-element-id="agents-store-search-input"
              type="search"
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              className="ms-auto dark:border-white/20 disabled:text-gray-500 sm:w-auto"
              placeholder={_({
                id: "NQ-qi8",
              })}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </Stack>
        )}
        <ContainerBox overflow="auto" my="2">
          {value && items2.length === 0 ? (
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
                <ResponsiveGrid
                  columns={{
                    base: 1,
                    "@750": 2,
                    "@1000": 3,
                    "@1500": 4,
                  }}
                  gap={4}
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
                            <Button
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
                              variant="success"
                              rounded="md"
                              weight="medium"
                              layout="inlineRow"
                              gap="2"
                              focusRing
                              scale="sm"
                              padding="compact"
                            >
                              <PlusIcon />
                            </Button>
                          )}
                        </Stack>
                      </Stack>
                    </div>
                  ))}
                </ResponsiveGrid>
              </div>
            ))}
          </Stack>
        </ContainerBox>
      </div>
    </div>
  );
}
