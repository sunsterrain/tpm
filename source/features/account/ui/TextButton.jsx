export function TextButton(props) {
  return (
    <button
      className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
      {...props}
    />
  );
}
