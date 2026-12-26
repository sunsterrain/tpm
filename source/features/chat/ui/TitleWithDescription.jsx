import { OptionDescriptionText, OptionTitleText } from "./TitleWithDescriptionElements.jsx";

export const TitleWithDescription = ({ title, description, active }) => (
  <div>
    <OptionTitleText active={active}>{title}</OptionTitleText>
    {description && <OptionDescriptionText active={active}>{description}</OptionDescriptionText>}
  </div>
);
