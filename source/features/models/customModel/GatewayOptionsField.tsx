import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";
import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import { Trans } from "@lingui/react";

import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";

import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";

import type { Dispatch, SetStateAction } from "react";

interface GatewayOptionsFieldProps {
  usesTypingMindProxy: boolean;
  setUsesTypingMindProxy: Dispatch<SetStateAction<boolean>>;
  translate: Translate;
  proxyExpiryHours: number | null;
  setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
  locked: boolean;
}

export function GatewayOptionsField({
  usesTypingMindProxy,
  setUsesTypingMindProxy,
  translate,
  proxyExpiryHours,
  setProxyExpiryHours,
  locked,
}: GatewayOptionsFieldProps) {
  return (
    <section>
      <ModelSectionHeading>
        <Trans id="TypingMind AI Gateway Options" />
      </ModelSectionHeading>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
        <Trans id="Route requests through TypingMind's server to bypass browser CORS restrictions." />
      </p>
      <div className="mt-3 space-y-3">
        <LabeledToggleSwitch
          data-element-id="custom-model-proxy-checkbox"
          enabled={usesTypingMindProxy}
          setEnabled={setUsesTypingMindProxy}
          label={translate("Route requests via TypingMind Cloud")}
        />
        {usesTypingMindProxy ? (
          <div className="space-y-2 ps-1 ms-12">
            <ModelFieldLabel>
              <Trans id="TypingMind AI Gateway Expiration" />
            </ModelFieldLabel>
            <div className="flex items-center gap-2 flex-wrap">
              <Field
                as="select"
                data-element-id="custom-model-proxy-expiration-select"
                variant="inset"
                className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50 !w-auto !pe-8"
                value={proxyExpiryHours === null ? "never" : "custom"}
                onChange={(event) =>
                  setProxyExpiryHours(event.target.value === "never" ? null : 24)
                }
                disabled={locked}
              >
                <option value="never">{translate("Never expires")}</option>
                <option value="custom">{translate("Custom duration")}</option>
              </Field>
              {proxyExpiryHours !== null ? (
                <>
                  <Field
                    data-element-id="custom-model-proxy-expiration-hours-input"
                    type="number"
                    min="1"
                    max="720"
                    variant="inset"
                    className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50 !w-24"
                    value={proxyExpiryHours}
                    onChange={(event) =>
                      setProxyExpiryHours(
                        Math.max(1, Math.min(720, Number(event.target.value) || 1)),
                      )
                    }
                    disabled={locked}
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <Trans id="hours" />
                  </span>
                </>
              ) : null}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {proxyExpiryHours !== null ? (
                <Trans id="TypingMind AI Gateway will be automatically disabled after this time (1-720 hours)." />
              ) : (
                <Trans id="TypingMind AI Gateway will stay enabled until you manually disable it." />
              )}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
