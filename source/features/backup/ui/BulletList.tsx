import type { ComponentProps } from "react";

export function BulletList(props: ComponentProps<"ul">) {
  return <ul className="ps-4 list-disc space-y-2" {...props} />;
}
