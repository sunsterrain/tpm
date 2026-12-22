export function SidebarMenuButton(props) {
  return (
    <button
      className="cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"
      {...props}
    />
  );
}
