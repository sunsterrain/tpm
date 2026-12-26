import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { ResponseToolButton } from "../ui/ResponseToolButton.jsx";

export function PrimaryResponseButton({ isPrimary, ...props }) {
  return (
    <ResponseToolButton
      className={joinClassNames(
        "dark:hover:text-white/80",
        isPrimary ? "text-green-500" : "text-gray-400 hover:text-gray-500 ",
      )}
      {...props}
    />
  );
}
