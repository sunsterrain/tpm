import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";

// A half-transparent white spinner for dark backgrounds.
export function MutedSpinner() {
  return (
    <span className="text-white/50">
      <LoadingSpinner />
    </span>
  );
}
