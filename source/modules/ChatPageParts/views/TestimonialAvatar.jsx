import { reviewAvatarPositions } from "../../ChatPage.jsx";
export function TestimonialAvatar({ handle, alt, className }) {
  const [value, value2] =
    reviewAvatarPositions[handle] || reviewAvatarPositions.default;
  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/testimonial-avatars.webp)",
        backgroundSize: "900% 900%",
        backgroundPosition: `${(100 * value) / 8}% ${(100 * value2) / 8}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
