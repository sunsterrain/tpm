import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { FeatureCardContent, FeatureCardFrame } from "./FeatureCardElements.tsx";
import type { ReactNode } from "react";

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
