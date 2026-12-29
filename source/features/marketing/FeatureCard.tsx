import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

function FeatureCardFrame(props: StackProps) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      bordered
      group
      fill="white"
      transition="all"
      {...props}
    />
  );
}

function FeatureCardContent(props: StackProps) {
  return (
    <Column
      position="relative"
      layer="10"
      fullHeight
      extraClassName="bg-white"
      rounded="2xl"
      {...props}
    />
  );
}

interface FeatureCardProps {
  title?: ReactNode;
  className: string | undefined;
  contentSectionClassName?: string;
  titleSectionClassName?: string;
  titleClassName?: string;
  description?: string;
  children?: ReactNode;
}

export function FeatureCard({
  title,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}: FeatureCardProps) {
  return (
    <FeatureCardFrame
      rounded="23px"
      hoverShadow="lg"
      className={joinClassNames("border-slate-300", className)}
    >
      <FeatureCardContent>
        <Stack grow className={contentSectionClassName}>
          {children}
        </Stack>
        <Column gap="1" padding="4" className={titleSectionClassName}>
          <Stack
            textAlign="start"
            weight="medium"
            className={titleClassName || "text-lg sm:text-xl"}
          >
            {title}
          </Stack>
          <Paragraph layout="start" scale="sm" tone="slateBody">
            {description}
          </Paragraph>
        </Column>
      </FeatureCardContent>
    </FeatureCardFrame>
  );
}
