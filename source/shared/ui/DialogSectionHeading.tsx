import { Heading } from "./Heading.tsx";
import { DialogTitleText } from "./DialogTitleText.tsx";
import type { ReactNode } from "react";

interface DialogSectionHeadingProps {
  inDialog?: boolean;
  className?: string;
  children: ReactNode;
}

export function DialogSectionHeading({ inDialog, className, children }: DialogSectionHeadingProps) {
  return inDialog ? (
    <DialogTitleText as="h2" tone="strong" scale="xl" weight="semibold" className={className}>
      {children}
    </DialogTitleText>
  ) : (
    <Heading
      level={4}
      data-step-heading={true}
      tabIndex={-1}
      tone="strong"
      scale="base"
      weight="semibold"
      outline="none"
      className={className}
    >
      {children}
    </Heading>
  );
}
