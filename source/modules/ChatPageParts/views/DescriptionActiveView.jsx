function callback(...args) {
  return args.filter(Boolean).join(" ");
}
export let DescriptionActiveView = ({ title: title2, description, active }) => (
  <div>
    <div
      className={callback(
        "text-black dark:text-white font-medium truncate w-full",
        active && "!text-white",
      )}
    >
      {title2}
    </div>
    {description && (
      <div
        className={callback(
          "text-xs text-gray-500 dark:text-gray-400 font-normal truncate w-full",
          active && "!text-gray-300",
        )}
      >
        {description}
      </div>
    )}
  </div>
);
