import { Button } from "../ui/Button.jsx";
export function AdminUnauthCloseButton(props) {
  return (
    <Button
      data-element-id="admin-unauth-close-button"
      layout="inlineRow"
      padding="md"
      scale="sm"
      className="font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600"
      focusRing
      extraClassName="focus:ring-blue-500 space-x-1 disabled:text-gray-400"
      {...props}
    />
  );
}
