// A small round status light. Its colour says what it means; pick a tone by meaning, not by colour.
const TONES = {
  idle: "bg-gray-400",
  success: "bg-green-500",
  connected: "bg-green-600 dark:bg-green-500 shrink-0",
  attention: "bg-orange-500 inline-block",
  warning: "bg-orange-500 shrink-0",
};

export function StatusDot({ tone, ...props }) {
  return <span className={`w-2 h-2 rounded-full ${TONES[tone]}`} {...props} />;
}
