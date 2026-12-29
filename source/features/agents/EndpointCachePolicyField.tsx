import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { Trans, useLingui } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";

interface EndpointCachePolicyFieldProps {
  isTesting: boolean;
  disabled: boolean;
  endpoint: DynamicContextEndpoint;
  onFieldChange: (event: string, fieldValue: string | number) => void;
}

export function EndpointCachePolicyField({
  isTesting,
  disabled,
  endpoint,
  onFieldChange,
}: EndpointCachePolicyFieldProps) {
  const { _ } = useLingui();
  return (
    <ResponsiveFormRow>
      <Stack fullWidth minZero space="2">
        <FormLabel as="div">
          <Trans id="uL2j1y" /* Cache Refresh Policy */ />
        </FormLabel>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-cache-policy-select"
          disabled={isTesting || disabled}
          value={endpoint.cacheRefreshPolicy}
          onChange={(event) => {
            onFieldChange("cacheRefreshPolicy", event.target.value);
          }}
          options={[
            {
              value: "REFRESH_NEVER",
              label: _({
                id: "PPDN8S" /* No refresh. Use until cache expires. */,
              }),
            },
            {
              value: "REFRESH_PER_CHAT",
              label: _({
                id: "PjpB64" /* Refresh once per chat (or when cache expires) */,
              }),
            },
            {
              value: "REFRESH_PER_MESSAGE",
              label: _({
                id: "rC5mbl" /* Refresh once per message (or when cache expires) */,
              }),
            },
          ]}
        />
      </Stack>
      <MethodFieldColumn>
        <FormLabel as="div">
          <Trans id="KiUAH8" /* Cache Expire Time */ />
        </FormLabel>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-cache-duration-select"
          disabled={isTesting || disabled}
          value={endpoint.cacheDurationHours}
          onChange={(event) => {
            onFieldChange("cacheDurationHours", Number(event.target.value));
          }}
          options={Array.from({
            length: 24,
          }).map((item, index) => ({
            value: index + 1,
            label: _({
              id: "M4fjIB" /* {0} hours */,
              values: {
                0: index + 1,
              },
            }),
          }))}
        />
      </MethodFieldColumn>
    </ResponsiveFormRow>
  );
}
