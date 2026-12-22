import { joinClassNames } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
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
      <Column
        position="relative"
        className="z-10"
        fullHeight
        extraClassName="bg-white"
        rounded="2xl"
      >
        <Stack grow className={joinClassNames(contentSectionClassName)}>
          {children}
        </Stack>
        <Column
          gap="1"
          padding="4"
          className={joinClassNames(titleSectionClassName)}
        >
          <Stack
            textAlign="start"
            weight="medium"
            className={joinClassNames(titleClassName || "text-lg sm:text-xl")}
          >
            {title2}
          </Stack>
          <Paragraph layout="start" scale="sm" className="text-slate-700">
            {description}
          </Paragraph>
        </Column>
      </Column>
    </div>
  );
}
