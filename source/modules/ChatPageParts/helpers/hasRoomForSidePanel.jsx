export function hasRoomForSidePanel(activePanel, sidebarWidth) {
  if (window.innerWidth < 1024) return false;
  const amount = window.innerWidth - sidebarWidth;
  const panelWidth = Math.min(amount / 2, activePanel.maxWidth ?? 1 / 0);
  return amount - panelWidth >= 600;
}
