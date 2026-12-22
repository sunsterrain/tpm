export function SkeletonBar(props) {
  return (
    <span
      className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500"
      {...props}
    />
  );
}
