export function AssistantTypingIcon() {
  return (
    <svg
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <rect
        className="opacity-animation"
        x="6"
        y="2"
        rx="2"
        ry="2"
        width="12"
        height="20"
        fill="currentColor"
      />
      <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .opacity-animation {
            animation: blink 1s linear infinite;
          }
        `}</style>
    </svg>
  );
}
