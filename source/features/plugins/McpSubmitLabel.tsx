import { Trans } from "@lingui/react";

export function McpSubmitLabel({
  isSending,
  isEditing,
}: {
  isSending: boolean;
  isEditing: boolean;
}) {
  if (isSending) {
    return isEditing ? <Trans id="Updating..." /> : <Trans id="Creating..." />;
  }
  return isEditing ? <Trans id="Update connection" /> : <Trans id="Create connection" />;
}
