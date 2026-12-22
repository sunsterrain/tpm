import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { SecretInput } from "../../ui/SecretInput.jsx";
import { modelInputClasses, customParamTypeOptions } from "../../Models.jsx";
import { v4 as uuidv4 } from "uuid";
import {
  CloseBoldIcon,
  PlusIcon,
} from "../../icons/ReactIconsLargeSolidPack.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ModelFieldLabel } from "../../components/blocks/ModelFieldLabel.jsx";
import { ModelSectionHeading } from "../../components/blocks/ModelSectionHeading.jsx";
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
        <Row gap="2">
          <ModelSectionHeading>
            <Trans id="GnfGTT" />
          </ModelSectionHeading>
        </Row>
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
          <LinkButton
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
          </LinkButton>
        </Stack>
      </section>
      <section>
        <ModelSectionHeading>
          <Trans id="pC7150" />
        </ModelSectionHeading>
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
          <LinkButton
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
          </LinkButton>
        </Stack>
      </section>
      {showProxyOptions ? (
        <section>
          <ModelSectionHeading>
            <Trans id="JXMFn1" />
          </ModelSectionHeading>
          <Paragraph mt="0.5" scale="xs" tone="soft">
            <Trans id="4iAz2V" />
          </Paragraph>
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
                <ModelFieldLabel>
                  <Trans id="1x1o1C" />
                </ModelFieldLabel>
                <Row gap="2" wrapItems>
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
                    <>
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
                    </>
                  ) : null}
                </Row>
                <Paragraph scale="xs" tone="soft">
                  {eQ2 !== null ? <Trans id="YRSh_F" /> : <Trans id="XwEYI2" />}
                </Paragraph>
              </div>
            ) : null}
          </Stack>
        </section>
      ) : null}
    </Stack>
  );
}
