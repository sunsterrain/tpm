import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import "react/jsx-runtime";
import { Description, Label, RadioGroup, Radio } from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
import { MutedText } from "../components/ui/MutedText.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
function MfaMethodChooser({
  passkeyDomain,
  onChoose,
  onCancel,
  cancelLabel,
  inDialog = false,
}) {
  let [value, setValue] = React.useState("passkey"),
    items = [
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
    <Column data-element-id="mfa-method-chooser">
      <Stack space="0.5" mb="4">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="T65b7l" />
        </DialogSectionHeading>
        <MutedText as="p">
          <Trans id="z-X1I-" />
        </MutedText>
      </Stack>
      <RadioGroup
        data-element-id="mfa-method-options"
        value={value}
        onChange={setValue}
        className="flex flex-col gap-2"
      >
        {items.map((item) => (
          <Radio
            value={item.id}
            data-element-id="mfa-method-option"
            data-element-key={item.id}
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
            key={item.id}
          >
            {({ checked }) => (
              <>
                <InlineRow
                  aria-hidden="true"
                  noShrink
                  rounded="full"
                  mt="0.5"
                  className={joinClassNames(
                    "h-5 w-5 justify-center border",
                    checked
                      ? "border-blue-600 bg-blue-600"
                      : "border-slate-400 bg-slate-100 dark:border-slate-600 dark:bg-white/10",
                  )}
                >
                  {checked ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </InlineRow>
                <Text minZero grow>
                  <Label
                    as="span"
                    className="block cursor-pointer font-medium text-slate-900 dark:text-white"
                  >
                    {item.title}
                  </Label>
                  <Description
                    as="span"
                    className="block break-words text-slate-600 dark:text-slate-400"
                  >
                    {item.description}
                  </Description>
                </Text>
              </>
            )}
          </Radio>
        ))}
      </RadioGroup>
      <Row
        mt="5"
        className="flex-col-reverse"
        gap="2"
        responsiveRow
        extraClassName="sm:justify-end"
        align="none"
      >
        <ThemedButton
          data-element-id="mfa-method-cancel-button"
          theme="light-slate"
          onClick={onCancel}
        >
          {cancelLabel || <Trans id="dEgA5A" />}
        </ThemedButton>
        <ThemedButton
          data-element-id="mfa-method-continue-button"
          onClick={() => onChoose(value)}
        >
          <Trans id="xGVfLh" />
        </ThemedButton>
      </Row>
    </Column>
  );
}
export { MfaMethodChooser };
