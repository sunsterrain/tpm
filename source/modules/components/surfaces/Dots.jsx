export function OrangeDot(props) {
  return (
    <span
      className="bg-orange-500 w-2 h-2 rounded-full inline-block"
      {...props}
    />
  );
}
export function GradientDot(props) {
  return (
    <div
      className="h-2 w-2 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]"
      {...props}
    />
  );
}
