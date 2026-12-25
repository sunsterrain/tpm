import { joinClassNames } from "../../ui/joinClassNames.jsx";

import {
  OptionDescriptionText,
  OptionTitleText,
} from "./TitleWithDescriptionElements.jsx";
export const TitleWithDescription = ({ title, description, active }) => (
  <div>
    <OptionTitleText className={joinClassNames(active && "!text-white")}>
      {title}
    </OptionTitleText>
    {description && (
      <OptionDescriptionText
        className={joinClassNames(active && "!text-gray-300")}
      >
        {description}
      </OptionDescriptionText>
    )}
  </div>
);
