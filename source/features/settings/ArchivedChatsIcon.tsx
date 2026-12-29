import { ArchiveIcon } from "../../shared/icons/libraryIcons.ts";

export function ArchivedChatsIcon(props: { "aria-hidden"?: boolean | "true" | "false" }) {
  return <ArchiveIcon className="me-2 h-4 w-4 text-white group-hover:text-white" {...props} />;
}
