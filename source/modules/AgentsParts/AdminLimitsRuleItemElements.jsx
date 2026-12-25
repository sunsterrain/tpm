import { Button } from "../components/ui/Button.jsx";

export function AdminLimitsRuleRemoveButton(props) {
  return (
    <Button
      rounded="xl"
      layout="rowCenter"
      transition="colors"
      padding="chip"
      noShrink
      tone="slateMuted"
      h="11"
      hoverTone="danger"
      className="min-w-11 hover:bg-red-50"
      {...props}
    />
  );
}
