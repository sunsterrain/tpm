import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ChatFileOpenButton({ readOnly, ...props }) {
  return (
    <button
      type="button"
      className={joinClassNames(
        "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
        readOnly ? "cursor-default" : "",
      )}
      {...props}
    />
  );
}
