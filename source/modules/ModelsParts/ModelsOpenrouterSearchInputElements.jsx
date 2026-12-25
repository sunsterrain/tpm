import { Stack } from "../components/ui/Stack.jsx";

export function OpenRouterModelTable(props) {
  return (
    <Stack
      fullWidth
      textSize="sm"
      className="max-h-[400px]"
      overflow="auto"
      scrollbar
      rounded="xl"
      bordered
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

export function OpenRouterTableHead(props) {
  return (
    <thead
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0"
      {...props}
    />
  );
}

export function ModelsOpenrouterModelItemtr(props) {
  return (
    <tr
      className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
      {...props}
    />
  );
}
