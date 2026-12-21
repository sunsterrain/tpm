export function ShareArtifactDescriptionTextarea(props) {
  return (
    <textarea
      data-element-id="share-artifact-description-textarea"
      className="w-full px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800 resize-y"
      {...props}
    />
  );
}
