import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Description, Label, RadioGroup, Radio } from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
import { MUTED_TEXT_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
function MfaMethodChooser({
  passkeyDomain,
  onChoose,
  onCancel,
  cancelLabel,
  inDialog = false,
}) {
  let [f, p] = React.useState("passkey"),
    b = [
      {
        id: "passkey",
        title: <Trans id="FGSN4s" />,
        description: (
          <Trans
            id="vuhXpP"
            values={{
              passkeyDomain,
            }}
          />
        ),
      },
      {
        id: "totp",
        title: <Trans id="H7qgYQ" />,
        description: <Trans id="AEDEcv" />,
      },
    ];
  return (
    <div data-element-id="mfa-method-chooser" className="flex flex-col">
      <div className="space-y-0.5 mb-4">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="T65b7l" />
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          <Trans id="z-X1I-" />
        </p>
      </div>
      <RadioGroup
        data-element-id="mfa-method-options"
        value={f}
        onChange={p}
        className="flex flex-col gap-2"
      >
        {b.map((e) => (
          <Radio
            value={e.id}
            data-element-id="mfa-method-option"
            data-element-key={e.id}
            className={({ checked, focus }) =>
              joinClassNames(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm outline-none",
                checked
                  ? "border-blue-600 ring-2 ring-blue-600 dark:border-blue-500 dark:ring-blue-500"
                  : "border-slate-200 dark:border-white/10",
                focus
                  ? "ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900"
                  : "",
              )
            }
            key={e.id}
          >
            {({ checked }) => (
              <ReactJsxRuntime.Fragment>
                <span
                  aria-hidden="true"
                  className={joinClassNames(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                    checked
                      ? "border-blue-600 bg-blue-600"
                      : "border-slate-400 bg-slate-100 dark:border-slate-600 dark:bg-white/10",
                  )}
                >
                  {checked ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <Label
                    as="span"
                    className="block cursor-pointer font-medium text-slate-900 dark:text-white"
                  >
                    {e.title}
                  </Label>
                  <Description
                    as="span"
                    className="block break-words text-slate-600 dark:text-slate-400"
                  >
                    {e.description}
                  </Description>
                </span>
              </ReactJsxRuntime.Fragment>
            )}
          </Radio>
        ))}
      </RadioGroup>
      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <ThemedButton
          data-element-id="mfa-method-cancel-button"
          theme="light-slate"
          onClick={onCancel}
        >
          {cancelLabel || <Trans id="dEgA5A" />}
        </ThemedButton>
        <ThemedButton
          data-element-id="mfa-method-continue-button"
          onClick={() => onChoose(f)}
        >
          <Trans id="xGVfLh" />
        </ThemedButton>
      </div>
    </div>
  );
}
export { MfaMethodChooser };
