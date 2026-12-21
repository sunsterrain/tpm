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
export function renderModelHeaders({
  ek,
  Z,
  locked,
  eN,
  eS,
  eA,
  showProxyOptions,
  enabled,
  setEnabled,
  eQ,
  eX,
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="flex items-center gap-2">
          <h4 className={modelSectionHeadingClasses}>
            <Trans id="GnfGTT" />
          </h4>
        </div>
        <div className="mt-3 space-y-2">
          {ek.map((e, s) => (
            <div
              data-element-id="custom-model-header-item"
              data-element-key={e.id}
              className="grid grid-cols-[1fr_1fr_auto] items-center gap-2"
              key={e.id || s}
            >
              <input
                dir="ltr"
                data-element-id="custom-model-header-key-input"
                type="text"
                placeholder={Z({
                  id: "F6Go3M",
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-2 sm:col-span-1",
                )}
                autoComplete="off"
                disabled={locked}
                value={e.key}
                onChange={(e) => {
                  let t = [...ek];
                  t[s].key = e.target.value;
                  eN(t);
                }}
              />
              <div className="order-last col-span-3 sm:-order-none sm:col-span-1">
                <SecretInput
                  data-element-id="custom-model-header-value-input"
                  type="text"
                  placeholder={Z({
                    id: "BCL8Ot",
                  })}
                  className={modelInputClasses}
                  disabled={locked}
                  value={e.value}
                  onChange={(e) => {
                    let t = [...ek];
                    t[s].value = e;
                    eN(t);
                  }}
                />
              </div>
              <ConfirmationButton
                data-element-id="custom-model-header-delete-button"
                className="flex-shrink-0 h-11 w-11 inline-flex items-center justify-center rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-xs font-semibold"
                onConfirmed={() => {
                  let e = [...ek];
                  e.splice(s, 1);
                  eN(e);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </div>
          ))}
          <button
            data-element-id="custom-model-header-add-button"
            type="button"
            onClick={() =>
              eN((e) => [
                ...e,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="IFU7Nm" />
          </button>
        </div>
      </section>
      <section>
        <h4 className={modelSectionHeadingClasses}>
          <Trans id="pC7150" />
        </h4>
        <div className="mt-3 space-y-2">
          {eS.map((e, s) => (
            <div
              data-element-id="custom-model-body-param-item"
              data-element-key={e.id}
              className="grid grid-cols-[1fr_1fr_auto] items-center gap-2"
              key={e.id}
            >
              <div className="grid grid-cols-[120px_1fr] col-span-2 sm:col-span-1 gap-2">
                <select
                  data-element-id="custom-model-body-param-type-select"
                  className={modelInputClasses}
                  value={e.type}
                  onChange={(e) => {
                    let t = [...eS];
                    t[s].type = e.target.value;
                    eA(t);
                  }}
                >
                  {customParamTypeOptions.map((e) => (
                    <option value={e} key={e}>
                      {e}
                    </option>
                  ))}
                </select>
                <input
                  dir="ltr"
                  data-element-id="custom-model-body-param-key-input"
                  type="text"
                  placeholder={Z({
                    id: "8B-pY5",
                  })}
                  className={modelInputClasses}
                  autoComplete="off"
                  disabled={locked}
                  value={e.key}
                  onChange={(e) => {
                    let t = [...eS];
                    t[s].key = e.target.value;
                    eA(t);
                  }}
                />
              </div>
              <input
                dir="ltr"
                data-element-id="custom-model-body-param-value-input"
                type="text"
                placeholder={Z({
                  id: "i-CFi4",
                })}
                className={joinClassNames(
                  modelInputClasses,
                  "col-span-3 order-last sm:col-span-1 sm:order-none",
                )}
                autoComplete="off"
                disabled={locked}
                value={e.value}
                onChange={(e) => {
                  let t = [...eS];
                  t[s].value = e.target.value;
                  eA(t);
                }}
              />
              <ConfirmationButton
                data-element-id="custom-model-body-param-delete-button"
                className="flex-shrink-0 h-11 w-11 inline-flex items-center justify-center rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-xs font-semibold"
                onConfirmed={() => {
                  let e = [...eS];
                  e.splice(s, 1);
                  eA(e);
                }}
              >
                <CloseBoldIcon className="h-3.5 w-3.5" />
              </ConfirmationButton>
            </div>
          ))}
          <button
            data-element-id="custom-model-body-param-add-button"
            type="button"
            onClick={() =>
              eA((e) => [
                ...e,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                  type: "string",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
          >
            <PlusIcon className="h-3 w-3" />
            <Trans id="2tuwGz" />
          </button>
        </div>
      </section>
      {showProxyOptions ? (
        <section>
          <h4 className={modelSectionHeadingClasses}>
            <Trans id="JXMFn1" />
          </h4>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <Trans id="4iAz2V" />
          </p>
          <div className="mt-3 space-y-3">
            <LabeledToggleSwitch
              data-element-id="custom-model-proxy-checkbox"
              enabled={enabled}
              setEnabled={setEnabled}
              label={Z({
                id: "7aE5UL",
              })}
            />
            {enabled ? (
              <div className="ms-12 ps-1 space-y-2">
                <label className={formLabelClasses}>
                  <Trans id="1x1o1C" />
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    data-element-id="custom-model-proxy-expiration-select"
                    className={joinClassNames(
                      modelInputClasses,
                      "!w-auto !pe-8",
                    )}
                    value={null === eQ ? "never" : "custom"}
                    onChange={(e) => eX("never" === e.target.value ? null : 24)}
                    disabled={locked}
                  >
                    <option value="never">
                      {Z({
                        id: "O1Aswy",
                      })}
                    </option>
                    <option value="custom">
                      {Z({
                        id: "80MShm",
                      })}
                    </option>
                  </select>
                  {null !== eQ ? (
                    <ReactJsxRuntime.Fragment>
                      <input
                        data-element-id="custom-model-proxy-expiration-hours-input"
                        type="number"
                        min="1"
                        max="720"
                        className={joinClassNames(modelInputClasses, "!w-24")}
                        value={eQ}
                        onChange={(e) =>
                          eX(
                            Math.max(
                              1,
                              Math.min(720, Number(e.target.value) || 1),
                            ),
                          )
                        }
                        disabled={locked}
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        <Trans id="Wdy_AY" />
                      </span>
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {null !== eQ ? <Trans id="YRSh_F" /> : <Trans id="XwEYI2" />}
                </p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
