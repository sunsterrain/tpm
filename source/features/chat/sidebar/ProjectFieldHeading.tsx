import { Column } from "../../../shared/ui/Column.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { ProjectFieldTitle } from "./ProjectSettingsElements.tsx";
import type { ReactNode } from "react";

/** Name and explanation above a field of the project settings. */
export const ProjectFieldHeading = ({
  title,
  description,
}: {
  title: ReactNode;
  description: string;
}) => (
  <Column gap="1" antialiased>
    <ProjectFieldTitle>{title}</ProjectFieldTitle>
    <Paragraph tone="body" scale="xs">
      {description}
    </Paragraph>
  </Column>
);
