import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

function OptionTitleText({
  active,
  ...props
}: Omit<StackProps, "active"> & { active: boolean | undefined }) {
  return (
    <Box
      tone="black"
      fullWidth
      weight="medium"
      truncate
      className={active ? "!text-white" : undefined}
      {...props}
    />
  );
}

function OptionDescriptionText({
  active,
  ...props
}: Omit<StackProps, "active"> & { active: boolean | undefined }) {
  return (
    <Box
      tone="grayMuted"
      fullWidth
      textSize="xs"
      weight="normal"
      truncate
      className={active ? "!text-gray-300" : undefined}
      {...props}
    />
  );
}

interface TitleWithDescriptionProps {
  title: string;
  description?: ReactNode;
  active?: boolean;
}

export const TitleWithDescription = ({ title, description, active }: TitleWithDescriptionProps) => (
  <div>
    <OptionTitleText active={active}>{title}</OptionTitleText>
    {description && <OptionDescriptionText active={active}>{description}</OptionDescriptionText>}
  </div>
);
