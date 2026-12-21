export function ModelPickerDismissModelButton(props) {
  return (
    <button
      data-element-id="model-picker-dismiss-model-button"
      className="peer absolute end-0 top-0 flex opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      {...props}
    />
  );
}
