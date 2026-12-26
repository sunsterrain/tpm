export function hasRoomForSidePanel(activePanel: any, sidebarWidth: number) {
  if (window.innerWidth < 1024) return false;
  const availableWidth = window.innerWidth - sidebarWidth;
  const panelWidth = Math.min(availableWidth / 2, activePanel.maxWidth ?? Infinity);
  return availableWidth - panelWidth >= 600;
}
