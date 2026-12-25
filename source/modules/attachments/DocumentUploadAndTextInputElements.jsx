import { GrowingTextArea } from "../components/ui/GrowingTextArea.jsx";

export function SimpleChatMessage(props) {
  return (
    <GrowingTextArea
      layout="filled"
      text="fine"
      fill="slate"
      tone="strong"
      rounded="xl"
      padding="x4"
      fullWidth
      fixedSize
      hint="slateLight"
      className="dark:placeholder:text-slate-400 grow max-h-[200px]"
      {...props}
    />
  );
}
