import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { Description, RadioGroup, Radio, Label } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps, MouseEvent } from "react";

function MfaMethodRadio(props: TextProps) {
  return <InlineRow noShrink rounded="full" mt="0.5" box="5" border justify="center" {...props} />;
}

function MfaMethodLabel(props: ComponentProps<typeof Label>) {
  return (
    <Label className="block cursor-pointer font-medium text-slate-900 dark:text-white" {...props} />
  );
}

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
      title: <Trans id="FGSN4s" /* Passkey */ />,
      description: (
        <Trans
          id="vuhXpP"
          /* Log in with your fingerprint, face, screen lock or a security key. It works only at {passk... */ values={{
            passkeyDomain,
          }}
        />
      ),
    },
    {
      id: "totp",
      title: <Trans id="H7qgYQ" /* Authenticator app */ />,
      description: (
        <Trans
          id="AEDEcv" /* Log in with a 6-digit code from an app on your phone. It works anywhere you log in. */
        />
      ),
    },
  ];
  return (
    <Column data-element-id="mfa-method-chooser">
      <Stack space="0.5" mb="4">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="T65b7l" /* Set up two-factor authentication */ />
        </DialogSectionHeading>
        <MutedText as="p">
          <Trans id="z-X1I-" /* Choose one to start with. You can add the other later. */ />
        </MutedText>
      </Stack>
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
                <MfaMethodRadio
                  aria-hidden="true"
                  fill={checked ? "accent" : "slate"}
                  line={checked ? "blueStrong" : "slateDeep"}
                >
                  {checked ? <Text box="2" rounded="full" fill="white" /> : null}
                </MfaMethodRadio>
                <Text minZero grow>
                  <MfaMethodLabel as="span">{item.title}</MfaMethodLabel>
                  <Description
                    as="span"
                    className="block break-words text-slate-600 dark:text-slate-400"
                  >
                    {item.description}
                  </Description>
                </Text>
              </>
            )}
          </MfaMethodOption>
        ))}
      </RadioGroup>
      <DialogButtonRow mt="5">
        <ThemedButton
          data-element-id="mfa-method-cancel-button"
          theme="light-slate"
          onClick={onCancel}
        >
          {cancelLabel || <Trans id="dEgA5A" /* Cancel */ />}
        </ThemedButton>
        <ThemedButton
          data-element-id="mfa-method-continue-button"
          onClick={() => onChoose(selectedMethod)}
        >
          <Trans id="xGVfLh" /* Continue */ />
        </ThemedButton>
      </DialogButtonRow>
    </Column>
  );
}
