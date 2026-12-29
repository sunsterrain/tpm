export function AwardLeaf({ mirrored }: { mirrored?: boolean }) {
  return (
    <img
      src="/assets/marketing/award-leaf.webp"
      alt={""}
      aria-hidden="true"
      className={`shrink-0 h-8 sm:h-9 aspect-[653/1037] dark:invert ${mirrored ? "scale-x-[-1]" : ""}`}
    />
  );
}
