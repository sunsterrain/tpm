import { reviewAvatarPositions } from "./reviewAvatarPositions.ts";

interface TestimonialAvatarProps {
  handle?: any;
  alt?: string;
  className: string | undefined;
}

export function TestimonialAvatar({ handle, alt, className }: TestimonialAvatarProps) {
  const [column, row] = reviewAvatarPositions[handle] || reviewAvatarPositions.default;
  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/testimonial-avatars.webp)",
        backgroundSize: "900% 900%",
        backgroundPosition: `${(100 * column) / 8}% ${(100 * row) / 8}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
