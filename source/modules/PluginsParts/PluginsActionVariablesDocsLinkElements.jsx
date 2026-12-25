import { Column } from "../components/ui/Column.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ProcessingEngineColumn(props) {
  return (
    <Column
      responsiveRow
      align="stretch"
      className="sm:items-start"
      gap="3"
      {...props}
    />
  );
}

export function ProcessingEngineSection(props) {
  return <Stack noShrink fullWidth className="sm:w-64" space="2" {...props} />;
}
