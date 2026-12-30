// A menu fades in when it opens. If an item is clicked during that fade while the browser is busy, Headless UI closes
// the menu but leaves it on the page: invisible, and still catching every click. The original app does this too. So a
// test waits here until the open menu has finished fading in.
export async function menuReady(page) {
  await page.waitForFunction(
    () => {
      const menus = [...document.querySelectorAll('[role="menu"]')];
      const still = (menu) =>
        getComputedStyle(menu).opacity === "1" && !menu.classList.contains("duration-100") && !menu.getAnimations().length;
      window.menuStill = menus.length && menus.every(still) ? (window.menuStill || 0) + 1 : 0;
      if (window.menuStill < 3) return false;
      window.menuStill = 0;
      return true;
    },
    null,
    { polling: 50 },
  );
}
