// The welcome dialog slides in when the app opens. In a short moment of that animation a click on "Try for
// free" closes it for the app but leaves it on the screen for good, and clicking again does nothing. So a
// test waits here until the dialog has finished moving. A person hardly ever clicks that fast.
export const tryForFree = '#headlessui-portal-root [data-element-id="landing-try-free-button"]';

export async function welcomeReady(page, timeout = 60000) {
  await page.locator(tryForFree).first().waitFor({ timeout });
  await page.waitForFunction(
    () => {
      const root = document.querySelector("#headlessui-portal-root");
      const still = root && !root.querySelector("[data-enter]"); // set by the dialog while it moves in
      window.welcomeStill = still ? (window.welcomeStill || 0) + 1 : 0;
      return window.welcomeStill >= 3;
    },
    null,
    { timeout, polling: 100 },
  );
}
