import { Trans } from "@lingui/react";

/** "None", shown where an agent has nothing set. */
export function NoneText({ as: Tag = "span" }: { as?: "div" | "span" }) {
  return (
    <Tag className="text-gray-500 italic">
      <Trans id="None" />
    </Tag>
  );
}
