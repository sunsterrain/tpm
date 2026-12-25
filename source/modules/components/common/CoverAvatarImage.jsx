export function CoverAvatarImage(props) {
  return (
    <img
      className="w-full h-full object-cover error-fallback-gray"
      {...props}
    />
  );
}
