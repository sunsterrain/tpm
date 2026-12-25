import { OptionList } from "../ui/OptionList.jsx";

export function SelectorOptionList(props) {
  return (
    <OptionList
      surface="popup"
      layout="column"
      rounded="xl"
      padding="2"
      placement="floating"
      scroll="hidden"
      {...props}
    />
  );
}
