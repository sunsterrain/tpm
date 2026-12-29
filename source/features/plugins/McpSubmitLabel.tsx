import { Trans } from "@lingui/react";

export function McpSubmitLabel({
  isSending,
  isEditing,
}: {
  isSending: boolean;
  isEditing: boolean;
}) {
  if (isSending) {
    return isEditing ? (
      <Trans id="RXbEvi" /* Updating... */ />
    ) : (
      <Trans id="HM56Bx" /* Creating... */ />
    );
  }
  return isEditing ? (
    <Trans id="O42pv9" /* Update connection */ />
  ) : (
    <Trans id="O7sXbf" /* Create connection */ />
  );
}
