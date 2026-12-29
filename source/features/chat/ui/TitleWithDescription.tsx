import { OptionDescriptionText, OptionTitleText } from "./TitleWithDescriptionElements.tsx";
import type { ReactNode } from "react";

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
