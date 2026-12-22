import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { SecretInput } from "../../ui/SecretInput.jsx";
import {
  modelSectionHeadingClasses,
  modelInputClasses,
  customParamTypeOptions,
  formLabelClasses,
} from "../../Models.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  CloseBoldIcon,
  PlusIcon,
} from "../../icons/ReactIconsLargeSolidPack.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function ModelHeaders({
  ek: ek2,
  Z: Z10,
  locked,
  eN: eN2,
  eS: eS2,
  eA: eA2,
  showProxyOptions,
  enabled,
  setEnabled,
  eQ: eQ2,
  eX: eX2,
}) {
  return (
    <Stack space="6">
      <section>
        <Stack layout="row" align="center" gap="2">
          <h4 className={modelSectionHeadingClasses}>
            <Trans id="GnfGTT" />
          </h4>
        </Stack>
        <Stack mt="3" space="2">
          {ek2.map((item, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-header-item"
              data-element-key={item.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={item.id || index}
            >
              <input
                dir="ltr"
                data-element-id="custom-model-header-key-input"
                type="text"
                placeholder={Z10({
                  id: "F6Go3M",
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-2 sm:col-span-1",
                )}
                autoComplete="off"
                disabled={locked}
                value={item.key}
                onChange={(event) => {
                  let items = [...ek2];
                  items[index].key = event.target.value;
                  eN2(items);
                }}
              />
              <div className="order-last col-span-3 sm:-order-none sm:col-span-1">
                <SecretInput
                  data-element-id="custom-model-header-value-input"
                  type="text"
                  placeholder={Z10({
                    id: "BCL8Ot",
                  })}
                  className={modelInputClasses}
                  disabled={locked}
                  value={item.value}
                  onChange={(event) => {
                    let items = [...ek2];
                    items[index].value = event;
                    eN2(items);
                  }}
                />
              </div>
              <ConfirmationButton
                data-element-id="custom-model-header-delete-button"
                className="flex-shrink-0 h-11 w-11 inline-flex items-center justify-center rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-xs font-semibold"
                onConfirmed={() => {
                  let items = [...ek2];
                  items.splice(index, 1);
                  eN2(items);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </ResponsiveGrid>
          ))}
          <Button
            data-element-id="custom-model-header-add-button"
            type="button"
            onClick={() =>
              eN2((items) => [
                ...items,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                },
              ])
            }
            variant="linkHover"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="1.5"
            transition="colors"
            scale="sm"
            className="px-2.5 py-1.5 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="IFU7Nm" />
          </Button>
        </Stack>
      </section>
      <section>
        <h4 className={modelSectionHeadingClasses}>
          <Trans id="pC7150" />
        </h4>
        <Stack mt="3" space="2">
          {eS2.map((item, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-body-param-item"
              data-element-key={item.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={item.id}
            >
              <ResponsiveGrid
                columns="[120px_1fr]"
                gap={2}
                className="col-span-2 sm:col-span-1"
              >
                <select
                  data-element-id="custom-model-body-param-type-select"
                  className={modelInputClasses}
                  value={item.type}
                  onChange={(event) => {
                    let items = [...eS2];
                    items[index].type = event.target.value;
                    eA2(items);
                  }}
                >
                  {customParamTypeOptions.map((customParamTypeOption) => (
                    <option
                      value={customParamTypeOption}
                      key={customParamTypeOption}
                    >
                      {customParamTypeOption}
                    </option>
                  ))}
                </select>
                <input
                  dir="ltr"
                  data-element-id="custom-model-body-param-key-input"
                  type="text"
                  placeholder={Z10({
                    id: "8B-pY5",
                  })}
                  className={modelInputClasses}
                  autoComplete="off"
                  disabled={locked}
                  value={item.key}
                  onChange={(event) => {
                    let items = [...eS2];
                    items[index].key = event.target.value;
                    eA2(items);
                  }}
                />
              </ResponsiveGrid>
              <input
                dir="ltr"
                data-element-id="custom-model-body-param-value-input"
                type="text"
                placeholder={Z10({
                  id: "i-CFi4",
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-3 order-last sm:col-span-1 sm:order-none",
                )}
                autoComplete="off"
                disabled={locked}
                value={item.value}
                onChange={(event) => {
                  let items = [...eS2];
                  items[index].value = event.target.value;
                  eA2(items);
                }}
              />
              <ConfirmationButton
                data-element-id="custom-model-body-param-delete-button"
                className="flex-shrink-0 h-11 w-11 inline-flex items-center justify-center rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-xs font-semibold"
                onConfirmed={() => {
                  let items = [...eS2];
                  items.splice(index, 1);
                  eA2(items);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </ResponsiveGrid>
          ))}
          <Button
            data-element-id="custom-model-body-param-add-button"
            type="button"
            onClick={() =>
              eA2((items) => [
                ...items,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                  type: "string",
                },
              ])
            }
            variant="linkHover"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="1.5"
            transition="colors"
            scale="sm"
            className="px-2.5 py-1.5 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="2tuwGz" />
          </Button>
        </Stack>
      </section>
      {showProxyOptions ? (
        <section>
          <h4 className={modelSectionHeadingClasses}>
            <Trans id="JXMFn1" />
          </h4>
          <Text as="p" mt="0.5" scale="xs" tone="soft">
            <Trans id="4iAz2V" />
          </Text>
          <Stack mt="3" space="3">
            <LabeledToggleSwitch
              data-element-id="custom-model-proxy-checkbox"
              enabled={enabled}
              setEnabled={setEnabled}
              label={Z10({
                id: "7aE5UL",
              })}
            />
            {enabled ? (
              <div className="ms-12 ps-1 space-y-2">
                <label className={formLabelClasses}>
                  <Trans id="1x1o1C" />
                </label>
                <Stack layout="row" align="center" gap="2" wrapItems>
                  <select
                    data-element-id="custom-model-proxy-expiration-select"
                    className={joinClassNames(
                      modelInputClasses,
                      "!w-auto !pe-8",
                    )}
                    value={eQ2 === null ? "never" : "custom"}
                    onChange={(event) =>
                      eX2(event.target.value === "never" ? null : 24)
                    }
                    disabled={locked}
                  >
                    <option value="never">
                      {Z10({
                        id: "O1Aswy",
                      })}
                    </option>
                    <option value="custom">
                      {Z10({
                        id: "80MShm",
                      })}
                    </option>
                  </select>
                  {eQ2 !== null ? (
                    <ReactJsxRuntime.Fragment>
                      <input
                        data-element-id="custom-model-proxy-expiration-hours-input"
                        type="number"
                        min="1"
                        max="720"
                        className={joinClassNames(modelInputClasses, "!w-24")}
                        value={eQ2}
                        onChange={(event) =>
                          eX2(
                            Math.max(
                              1,
                              Math.min(720, Number(event.target.value) || 1),
                            ),
                          )
                        }
                        disabled={locked}
                      />
                      <Text scale="sm" tone="body">
                        <Trans id="Wdy_AY" />
                      </Text>
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                </Stack>
                <Text as="p" scale="xs" tone="soft">
                  {eQ2 !== null ? <Trans id="YRSh_F" /> : <Trans id="XwEYI2" />}
                </Text>
              </div>
            ) : null}
          </Stack>
        </section>
      ) : null}
    </Stack>
  );
}
