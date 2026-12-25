import { Preformatted } from "../components/ui/Preformatted.jsx";

export function RawContentText(props) {
  return (
    <Preformatted
      fill="grayZinc"
      line="zinc"
      scale="sm"
      rounded="base"
      mb="2"
      padding="4"
      border
      scroll="auto"
      {...props}
    />
  );
}
