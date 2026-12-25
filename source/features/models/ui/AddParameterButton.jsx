import { LinkButton } from "../../../shared/ui/LinkButton.jsx";

export function AddParameterButton(props) {
  return (
    <LinkButton
      variant="linkHover"
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="1.5"
      transition="colors"
      scale="sm"
      className="px-2.5 py-1.5 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
      {...props}
    />
  );
}
