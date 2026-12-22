import { joinClassNames } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function ContentSectionClassNameTitleSectionClassNameView({
  title: title2,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}) {
  return (
    <div
      className={joinClassNames(
        className,
        "relative bg-white rounded-[23px] group overflow-hidden border border-slate-300 hover:shadow-lg transition-all",
      )}
    >
      <Stack
        position="relative"
        className="z-10"
        fullHeight
        layout="column"
        extraClassName="bg-white"
        rounded="2xl"
      >
        <div className={joinClassNames(contentSectionClassName, "flex-1")}>
          {children}
        </div>
        <div
          className={joinClassNames(
            titleSectionClassName,
            "flex flex-col gap-1 p-4",
          )}
        >
          <div
            className={joinClassNames(
              titleClassName || "text-lg sm:text-xl",
              "text-start font-medium",
            )}
          >
            {title2}
          </div>
          <Text as="p" layout="start" scale="sm" className="text-slate-700">
            {description}
          </Text>
        </div>
      </Stack>
    </div>
  );
}
