import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";
import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { Dispatch, SetStateAction } from "react";

interface GatewayOptionsFieldProps {
  usesTypingMindProxy: boolean;
  setUsesTypingMindProxy: Dispatch<SetStateAction<boolean>>;
  _: Translate;
  proxyExpiryHours: number | null;
  setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
  locked: boolean;
}

export function GatewayOptionsField({
  usesTypingMindProxy,
  setUsesTypingMindProxy,
  _,
  proxyExpiryHours,
  setProxyExpiryHours,
  locked,
}: GatewayOptionsFieldProps) {
  return (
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
          enabled={usesTypingMindProxy}
          setEnabled={setUsesTypingMindProxy}
          label={_({
            id: "7aE5UL" /* Route requests via TypingMind Cloud */,
          })}
        />
        {usesTypingMindProxy ? (
          <Box space="2" ps="1" ms="12">
            <ModelFieldLabel>
              <Trans id="1x1o1C" /* TypingMind AI Gateway Expiration */ />
            </ModelFieldLabel>
            <Row gap="2" wrapItems>
              <Field
                as="select"
                data-element-id="custom-model-proxy-expiration-select"
                variant="inset"
                rounded="xl"
                padding="x4"
                fullWidth
                text="sm"
                borderless
                h="11"
                focusRing="2"
                disabledCursor="default"
                placeholderOpacity="50"
                className="!w-auto !pe-8"
                value={proxyExpiryHours === null ? "never" : "custom"}
                onChange={(event) =>
                  setProxyExpiryHours(event.target.value === "never" ? null : 24)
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
              </Field>
              {proxyExpiryHours !== null ? (
                <>
                  <Field
                    data-element-id="custom-model-proxy-expiration-hours-input"
                    type="number"
                    min="1"
                    max="720"
                    variant="inset"
                    rounded="xl"
                    padding="x4"
                    fullWidth
                    text="sm"
                    borderless
                    h="11"
                    focusRing="2"
                    disabledCursor="default"
                    placeholderOpacity="50"
                    className="!w-24"
                    value={proxyExpiryHours}
                    onChange={(event) =>
                      setProxyExpiryHours(
                        Math.max(1, Math.min(720, Number(event.target.value) || 1)),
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
  );
}
