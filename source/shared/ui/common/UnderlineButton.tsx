import type { ComponentProps } from "react";

export function UnderlineButton(props: ComponentProps<"button">) {
  return <button className="text-blue-500 hover:underline" {...props} />;
}
