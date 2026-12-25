import { ArrowRightIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { Button } from "../components/ui/Button.jsx";

export function AgentsMobileCategoryItemFrame(props) {
  return (
    <Button
      hoverTone="black"
      scale="sm"
      padding="y2"
      wrap="nowrap"
      className="focus:text-black"
      {...props}
    />
  );
}

export function CategoryBackArrow(props) {
  return (
    <ArrowRightIcon
      className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100"
      {...props}
    />
  );
}
