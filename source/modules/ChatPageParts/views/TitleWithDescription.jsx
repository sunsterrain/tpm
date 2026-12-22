import { joinClassNames } from "../../ui/joinClassNames.jsx";
export const TitleWithDescription = ({ title, description, active }) => (
  <div>
    <div
      className={joinClassNames(
        "text-black dark:text-white font-medium truncate w-full",
        active && "!text-white",
      )}
    >
      {title}
    </div>
    {description && (
      <div
        className={joinClassNames(
          "text-xs text-gray-500 dark:text-gray-400 font-normal truncate w-full",
          active && "!text-gray-300",
        )}
      >
        {description}
      </div>
    )}
  </div>
);
