import { Anchor } from "../../shared/ui/Anchor.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { TestimonialAvatar } from "./TestimonialAvatar.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function TestimonialControls(props) {
  return <Row tone="slateStrong" ms="auto" justify="end" gap="2" {...props} />;
}

export function TestimonialColumns(props) {
  return (
    <div
      className="min-h-[404px] sm:min-h-0 columns-1 sm:columns-2 lg:columns-3 gap-4"
      {...props}
    />
  );
}

export function TestimonialsItem(props) {
  return (
    <Stack
      padding="6"
      rounded="3xl"
      textAlign="start"
      mb="4"
      mbSm="6"
      bordered
      line="slateLight"
      fill="white"
      shadow="sm"
      className="break-inside-avoid"
      {...props}
    />
  );
}

export function FeaturedAuthorRow(props) {
  return (
    <CenteredRow
      position="relative"
      padding="0.5"
      rounded="full"
      bordered
      squareAspect
      {...props}
    />
  );
}

export function FeaturedAuthorAvatar(props) {
  return <Stack box="12" layout="block" noShrink rounded="full" {...props} />;
}

export function FeaturedAuthorImage(props) {
  return (
    <TestimonialAvatar
      className="block h-12 w-12 rounded-full bg-gray-50"
      {...props}
    />
  );
}

export function FeaturedAuthorInitial(props) {
  return (
    <CenteredRow
      box="12"
      fill="black"
      rounded="full"
      extraClassName="text-white"
      weight="semibold"
      squareAspect
      {...props}
    />
  );
}

export function TestimonialsSourceLink(props) {
  return (
    <Anchor
      layout="row"
      rounded="full"
      padding="0.5"
      position="absolute"
      fill="white"
      border
      w="fit"
      justify="center"
      squareAspect
      className="-end-1 -bottom-1 border-white"
      {...props}
    />
  );
}
