import { Column } from "../../../shared/ui/Column.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ProjectFieldTitle } from "./ProjectSettingsElements.jsx";

/** Name and explanation above a field of the project settings. */
export const ProjectFieldHeading = ({ title, description }) => (
  <Column gap="1" antialiased>
    <ProjectFieldTitle>{title}</ProjectFieldTitle>
    <Paragraph tone="body" scale="xs">
      {description}
    </Paragraph>
  </Column>
);
