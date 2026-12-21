export function SpeechPlayerPauseButton(props) {
  return (
    <button
      data-element-id="speech-player-pause-button"
      className="px-4 py-2 rounded-full border border-gray-200 shadow-sm text-sm font-semibold text-gray-500 flex items-center justify-center gap-2 hover:text-black hover:shadow-md transition-all dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white bg-white"
      {...props}
    />
  );
}
