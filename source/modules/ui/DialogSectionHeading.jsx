import { joinClassNames } from "./joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
export function DialogSectionHeading({ inDialog, className, children }) {
  return inDialog ? (
    <DialogTitleText
      as="h2"
      tone="strong"
      scale="xl"
      weight="semibold"
      className={joinClassNames(className)}
    >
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
      className={joinClassNames("outline-none", className)}
    >
      {children}
    </Heading>
  );
}
