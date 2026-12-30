import type { ReactNode } from "react";
import { Trans } from "@lingui/react";
import { CommandSnippetRow } from "./ui/CommandSnippetRow.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";

/** The command that starts an MCP server, with a copy button. `children` are the requirements. */
export function McpServerCommand({
  label,
  helpLinkElementID,
  command,
  children,
}: {
  label: ReactNode;
  helpLinkElementID: string;
  command: string;
  children: ReactNode;
}) {
  return (
    <>
      <label className="font-semibold text-sm">
        <span>{label}</span>{" "}
        <a
          data-element-id={helpLinkElementID}
          className="hover:underline text-blue-500"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="(Need help?)" />
        </a>
      </label>
      {children}
      <CommandSnippetRow>
        <span className="truncate ps-2">{command}</span>
        <CopyContentButton content={command} />
      </CommandSnippetRow>
    </>
  );
}
