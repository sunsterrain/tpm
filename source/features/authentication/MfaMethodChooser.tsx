import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { Description, RadioGroup, Radio, Label } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useState, type ComponentProps, type MouseEvent } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

function getOptionClassName({ checked, focus }: { checked?: boolean; focus?: boolean }) {
  return joinClassNames(
    "flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm outline-none",
    checked
      ? "border-blue-600 ring-2 ring-blue-600 dark:border-blue-500 dark:ring-blue-500"
      : "border-slate-200 dark:border-white/10",
    focus ? "ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900" : "",
  );
}

/** Card for one login method, outlined in blue when it is chosen. */
function MfaMethodOption(props: ComponentProps<typeof Radio>) {
  return <Radio className={getOptionClassName} {...props} />;
}

interface MfaMethodChooserProps {
  passkeyDomain: any;
  onChoose: (event: string) => void;
  onCancel: (event: MouseEvent<any>) => void;
  cancelLabel?: string;
  inDialog?: boolean;
}

export function MfaMethodChooser({
  passkeyDomain,
  onChoose,
  onCancel,
  cancelLabel,
  inDialog = false,
}: MfaMethodChooserProps) {
  const [selectedMethod, setSelectedMethod] = useState("passkey");
  const methods = [
    {
      id: "passkey",
      title: <Trans id="Passkey" />,
      description: (
        <Trans
          id="Log in with your fingerprint, face, screen lock or a security key. It works only at {passkeyDomain}."
          values={{
            passkeyDomain,
          }}
        />
      ),
    },
    {
      id: "totp",
      title: <Trans id="Authenticator app" />,
      description: (
        <Trans id="Log in with a 6-digit code from an app on your phone. It works anywhere you log in." />
      ),
    },
  ];
  return (
    <div className="flex flex-col" data-element-id="mfa-method-chooser">
      <div className="space-y-0.5 mb-4">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="Set up two-factor authentication" />
        </DialogSectionHeading>
        <HelpText>
          <Trans id="Choose one to start with. You can add the other later." />
        </HelpText>
      </div>
      <RadioGroup
        data-element-id="mfa-method-options"
        value={selectedMethod}
        onChange={setSelectedMethod}
        className="flex flex-col gap-2"
      >
        {methods.map((item) => (
          <MfaMethodOption
            value={item.id}
            data-element-id="mfa-method-option"
            data-element-key={item.id}
            key={item.id}
          >
            {({ checked }) => (
              <>
                <span
                  className={`flex items-center shrink-0 rounded-full mt-0.5 h-5 w-5 border justify-center ${checked ? "bg-blue-600" : "bg-slate-100 dark:bg-white/10"} ${checked ? "border-blue-600" : "border-slate-400 dark:border-slate-600"}`}
                  aria-hidden="true"
                >
                  {checked ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <Label
                    className="block cursor-pointer font-medium text-slate-900 dark:text-white"
                    as="span"
                  >
                    {item.title}
                  </Label>
                  <Description
                    as="span"
                    className="block break-words text-slate-600 dark:text-slate-400"
                  >
                    {item.description}
                  </Description>
                </span>
              </>
            )}
          </MfaMethodOption>
        ))}
      </RadioGroup>
      <DialogButtonRow className="mt-5">
        <ThemedButton
          data-element-id="mfa-method-cancel-button"
          theme="light-slate"
          onClick={onCancel}
        >
          {cancelLabel || <Trans id="Cancel" />}
        </ThemedButton>
        <ThemedButton
          data-element-id="mfa-method-continue-button"
          onClick={() => onChoose(selectedMethod)}
        >
          <Trans id="Continue" />
        </ThemedButton>
      </DialogButtonRow>
    </div>
  );
}
