import { Heading } from "../../shared/ui/Heading.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function ReviewsPanel(props) {
  return <Stack padding="4" paddingSm="8" className="rounded-[30px]" space="10" {...props} />;
}

export function ReviewsHeaderGrid(props) {
  return <ResponsiveGrid gap={10} justify="between" className="max-w-6xl" mx="auto" {...props} />;
}

export function ReviewsHeading(props) {
  return <Heading layout="start" className="text-5xl sm:text-6xl" weight="semibold" {...props} />;
}
