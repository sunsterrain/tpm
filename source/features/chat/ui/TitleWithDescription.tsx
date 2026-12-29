import type { ComponentProps, ReactNode } from "react";

function OptionTitleText({
  active,
  ...props
}: Omit<ComponentProps<"div">, "active"> & { active: boolean | undefined }) {
  return (
    <div
      className={`text-black dark:text-white w-full font-medium truncate ${active ? "!text-white" : ""}`}
      {...props}
    />
  );
}

function OptionDescriptionText({
  active,
  ...props
}: Omit<ComponentProps<"div">, "active"> & { active: boolean | undefined }) {
  return (
    <div
      className={`text-gray-500 dark:text-gray-400 w-full text-xs font-normal truncate ${active ? "!text-gray-300" : ""}`}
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
