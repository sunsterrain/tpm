import { Button } from "../components/ui/Button.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";

export function McpConnectionConnectorButton(props) {
  return (
    <Button
      tone="link"
      weight="medium"
      cursor="pointer"
      underline
      className="hover:text-blue-800 dark:hover:text-blue-200"
      {...props}
    />
  );
}

export function McpAccountPicture(props) {
  return (
    <img
      className="w-12 h-12 rounded-full object-cover border-2 border-green-200 dark:border-green-800"
      {...props}
    />
  );
}

export function McpConnectionMoreMenu(props) {
  return (
    <PopoverCard
      line="slate"
      rounded="lg"
      padding="y1"
      offset="2"
      layer="60"
      shadow="lg"
      className="bg-white dark:bg-slate-800 min-w-[180px]"
      {...props}
    />
  );
}
