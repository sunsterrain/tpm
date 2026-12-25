import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function FeatureCard({
  title,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      bordered
      group
      fill="white"
      transition="all"
      className={joinClassNames(
        "rounded-[23px] border-slate-300 hover:shadow-lg",
        className,
      )}
    >
      <Column
        position="relative"
        layer="10"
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
            {title}
          </Stack>
          <Paragraph layout="start" scale="sm" tone="slateBody">
            {description}
          </Paragraph>
        </Column>
      </Column>
    </Box>
  );
}
