import { Box } from "../components/ui/Box.jsx";
import { Column } from "../components/ui/Column.jsx";

export function TestimonialBox(props) {
  return (
    <Box
      space="4"
      padding="4"
      rounded="2xl"
      mb="4"
      bordered
      cursor="default"
      fill="white"
      shadow="sm"
      className="break-inside-avoid border-slate-900/10 dark:bg-black dark:border-white/15"
      {...props}
    />
  );
}

export function TestimonialCardTestimonialAvatar(props) {
  return (
    <Box
      box="7"
      noShrink
      rounded="full"
      overflow="hidden"
      fill="slateMist"
      className="dark:bg-slate-800"
      {...props}
    />
  );
}

export function TestimonialRating(props) {
  return (
    <Column
      ms="auto"
      className="fade-in"
      noShrink
      align="end"
      gap="1.5"
      {...props}
    />
  );
}
