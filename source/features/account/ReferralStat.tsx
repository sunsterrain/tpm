export function ReferralStat({
  label,
  friendsPurchased,
}: {
  label: string;
  friendsPurchased: string;
}) {
  return (
    <div className="border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-2xl px-5 py-4 border">
      <div className="text-slate-500 dark:text-slate-400 uppercase tracking-wide text-xs font-semibold">
        {label}
      </div>
      <div className="text-slate-900 dark:text-white text-2xl font-bold mt-1">
        {friendsPurchased}
      </div>
    </div>
  );
}
