import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { SecretInput } from "../../../shared/ui/SecretInput.jsx";
import { modelInputClasses, customParamTypeOptions } from "../modelsHelpers.js";
import { v4 as uuidv4 } from "uuid";
import {
  CloseBoldIcon,
  PlusIcon,
} from "../../../shared/icons/ReactIconsLargeSolidPack.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ModelFieldLabel } from "../../../shared/ui/blocks/ModelFieldLabel.jsx";
import { ModelSectionHeading } from "../../../shared/ui/blocks/ModelSectionHeading.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { AddParameterButton } from "../../../shared/ui/buttons/AddParameterButton.jsx";
import { HeaderFieldGrid } from "./HeaderFieldGrid.jsx";

export function ModelHeaders({
  filteredHeaderRows,
  _,
  locked,
  setState,
  bodyRows,
  setBodyRows,
  showProxyOptions,
  enabled,
  setEnabled,
  eQ: proxyExpiryHours,
  setProxyExpiryHours,
}) {
  return (
    <Stack space="6">
      <section>
        <Row gap="2">
          <ModelSectionHeading>
            <Trans id="GnfGTT" /* Custom Headers */ />
          </ModelSectionHeading>
        </Row>
        <Stack mt="3" space="2">
          {filteredHeaderRows.map((headerRow, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-header-item"
              data-element-key={headerRow.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={headerRow.id || index}
            >
              <input
                dir="ltr"
                data-element-id="custom-model-header-key-input"
                type="text"
                placeholder={_({
                  id: "F6Go3M" /* Header Key */,
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-2 sm:col-span-1",
                )}
                autoComplete="off"
                disabled={locked}
                value={headerRow.key}
                onChange={(event) => {
                  const filteredHeaderRowsCopy = [...filteredHeaderRows];
                  filteredHeaderRowsCopy[index].key = event.target.value;
                  setState(filteredHeaderRowsCopy);
                }}
              />
              <div className="order-last col-span-3 sm:-order-none sm:col-span-1">
                <SecretInput
                  data-element-id="custom-model-header-value-input"
                  type="text"
                  placeholder={_({
                    id: "BCL8Ot" /* Header Value */,
                  })}
                  className={modelInputClasses}
                  disabled={locked}
                  value={headerRow.value}
                  onChange={(event) => {
                    const filteredHeaderRowsCopy = [...filteredHeaderRows];
                    filteredHeaderRowsCopy[index].value = event;
                    setState(filteredHeaderRowsCopy);
                  }}
                />
              </div>
              <ConfirmationButton
                data-element-id="custom-model-header-delete-button"
                layout="inlineCenter"
                hoverFill="danger"
                rounded="xl"
                weight="semibold"
                transition="colors"
                scale="xs"
                tone="grayFaint"
                h="11"
                w="11"
                hoverTone="danger"
                className="flex-shrink-0"
                onConfirmed={() => {
                  const filteredHeaderRowsCopy = [...filteredHeaderRows];
                  filteredHeaderRowsCopy.splice(index, 1);
                  setState(filteredHeaderRowsCopy);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </ResponsiveGrid>
          ))}
          <AddParameterButton
            data-element-id="custom-model-header-add-button"
            type="button"
            onClick={() =>
              setState((items) => [
                ...items,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                },
              ])
            }
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="IFU7Nm" /* Add header */ />
          </AddParameterButton>
        </Stack>
      </section>
      <section>
        <ModelSectionHeading>
          <Trans id="pC7150" /* Custom Body Params */ />
        </ModelSectionHeading>
        <Stack mt="3" space="2">
          {bodyRows.map((bodyRow, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-body-param-item"
              data-element-key={bodyRow.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={bodyRow.id}
            >
              <HeaderFieldGrid>
                <select
                  data-element-id="custom-model-body-param-type-select"
                  className={modelInputClasses}
                  value={bodyRow.type}
                  onChange={(event) => {
                    const bodyRowsCopy = [...bodyRows];
                    bodyRowsCopy[index].type = event.target.value;
                    setBodyRows(bodyRowsCopy);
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
                  placeholder={_({
                    id: "8B-pY5" /* Property */,
                  })}
                  className={modelInputClasses}
                  autoComplete="off"
                  disabled={locked}
                  value={bodyRow.key}
                  onChange={(event) => {
                    const bodyRowsCopy = [...bodyRows];
                    bodyRowsCopy[index].key = event.target.value;
                    setBodyRows(bodyRowsCopy);
                  }}
                />
              </HeaderFieldGrid>
              <input
                dir="ltr"
                data-element-id="custom-model-body-param-value-input"
                type="text"
                placeholder={_({
                  id: "i-CFi4" /* Property Value */,
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-3 order-last sm:col-span-1 sm:order-none",
                )}
                autoComplete="off"
                disabled={locked}
                value={bodyRow.value}
                onChange={(event) => {
                  const bodyRowsCopy = [...bodyRows];
                  bodyRowsCopy[index].value = event.target.value;
                  setBodyRows(bodyRowsCopy);
                }}
              />
              <ConfirmationButton
                data-element-id="custom-model-body-param-delete-button"
                layout="inlineCenter"
                hoverFill="danger"
                rounded="xl"
                weight="semibold"
                transition="colors"
                scale="xs"
                tone="grayFaint"
                h="11"
                w="11"
                hoverTone="danger"
                className="flex-shrink-0"
                onConfirmed={() => {
                  const bodyRowsCopy = [...bodyRows];
                  bodyRowsCopy.splice(index, 1);
                  setBodyRows(bodyRowsCopy);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </ResponsiveGrid>
          ))}
          <AddParameterButton
            data-element-id="custom-model-body-param-add-button"
            type="button"
            onClick={() =>
              setBodyRows((previousBodyRows) => [
                ...previousBodyRows,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                  type: "string",
                },
              ])
            }
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="2tuwGz" /* Add parameter */ />
          </AddParameterButton>
        </Stack>
      </section>
      {showProxyOptions ? (
        <section>
          <ModelSectionHeading>
            <Trans id="JXMFn1" /* TypingMind AI Gateway Options */ />
          </ModelSectionHeading>
          <Paragraph mt="0.5" scale="xs" tone="soft">
            <Trans
              id="4iAz2V" /* Route requests through TypingMind's server to bypass browser CORS restrictions. */
            />
          </Paragraph>
          <Stack mt="3" space="3">
            <LabeledToggleSwitch
              data-element-id="custom-model-proxy-checkbox"
              enabled={enabled}
              setEnabled={setEnabled}
              label={_({
                id: "7aE5UL" /* Route requests via TypingMind Cloud */,
              })}
            />
            {enabled ? (
              <Box space="2" ps="1" ms="12">
                <ModelFieldLabel>
                  <Trans id="1x1o1C" /* TypingMind AI Gateway Expiration */ />
                </ModelFieldLabel>
                <Row gap="2" wrapItems>
                  <select
                    data-element-id="custom-model-proxy-expiration-select"
                    className={joinClassNames(
                      modelInputClasses,
                      "!w-auto !pe-8",
                    )}
                    value={proxyExpiryHours === null ? "never" : "custom"}
                    onChange={(event) =>
                      setProxyExpiryHours(
                        event.target.value === "never" ? null : 24,
                      )
                    }
                    disabled={locked}
                  >
                    <option value="never">
                      {_({
                        id: "O1Aswy" /* Never expires */,
                      })}
                    </option>
                    <option value="custom">
                      {_({
                        id: "80MShm" /* Custom duration */,
                      })}
                    </option>
                  </select>
                  {proxyExpiryHours !== null ? (
                    <>
                      <input
                        data-element-id="custom-model-proxy-expiration-hours-input"
                        type="number"
                        min="1"
                        max="720"
                        className={joinClassNames(modelInputClasses, "!w-24")}
                        value={proxyExpiryHours}
                        onChange={(event) =>
                          setProxyExpiryHours(
                            Math.max(
                              1,
                              Math.min(720, Number(event.target.value) || 1),
                            ),
                          )
                        }
                        disabled={locked}
                      />
                      <Text scale="sm" tone="body">
                        <Trans id="Wdy_AY" /* hours */ />
                      </Text>
                    </>
                  ) : null}
                </Row>
                <Paragraph scale="xs" tone="soft">
                  {proxyExpiryHours !== null ? (
                    <Trans
                      id="YRSh_F" /* TypingMind AI Gateway will be automatically disabled after this time (1-720 hours). */
                    />
                  ) : (
                    <Trans
                      id="XwEYI2" /* TypingMind AI Gateway will stay enabled until you manually disable it. */
                    />
                  )}
                </Paragraph>
              </Box>
            ) : null}
          </Stack>
        </section>
      ) : null}
    </Stack>
  );
}
