import { GrowingTextArea, type GrowingTextAreaProps } from "../../shared/ui/GrowingTextArea.tsx";

export function SimpleChatMessage(props: GrowingTextAreaProps) {
  return (
    <GrowingTextArea
      layout="filled"
      className="text-base sm:text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl px-4 w-full resize-none placeholder:text-slate-400 dark:placeholder:text-slate-400 grow max-h-[200px]"
      {...props}
    />
  );
}
