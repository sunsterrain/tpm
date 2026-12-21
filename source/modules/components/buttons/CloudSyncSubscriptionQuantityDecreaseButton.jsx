export function CloudSyncSubscriptionQuantityDecreaseButton(props) {
  return (
    <button
      data-element-id="cloud-sync-subscription-quantity-decrease-button"
      className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-medium border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      {...props}
    />
  );
}
