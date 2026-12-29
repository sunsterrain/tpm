import type { ComponentProps } from "react";

type EditorToolbarAreaProps = Omit<ComponentProps<"div">, "concealed"> & {
  concealed: { fullyRewrite: boolean } | null;
};

export function EditorToolbarArea({ concealed, ...props }: EditorToolbarAreaProps) {
  return <div className={concealed ? "invisible" : undefined} {...props} />;
}
