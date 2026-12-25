import { useEffect } from "react";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
function useScreenWakeLock(props) {
  useEffect(() => {
    if (!props || !navigator.wakeLock) return;
    let isActive = true;
    let isRequesting = false;
    let wakeLock = null;
    const requestWakeLock = async () => {
      if (
        isActive &&
        !isRequesting &&
        !wakeLock &&
        document.visibilityState === "visible"
      ) {
        isRequesting = true;
        try {
          const element = await navigator.wakeLock.request("screen");
          if (!isActive) {
            await element.release();
            return;
          }
          wakeLock = element;
          element.addEventListener("release", () => {
            if (wakeLock === element) {
              wakeLock = null;
            }
          });
        } catch {
        } finally {
          isRequesting = false;
        }
      }
    };
    const handleVisibilitychange = () => {
      if (document.visibilityState === "visible") {
        requestWakeLock();
      }
    };
    requestWakeLock();
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", handleVisibilitychange);
      wakeLock?.release().catch(() => {});
      wakeLock = null;
    };
  }, [props]);
}
function BroomIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M6.096,7.032c.488,.791,1.111,1.636,1.904,2.468,1.074,1.125,2.194,1.948,3.204,2.546" />
        <StrokePath d="M10.376,7.374c3.158,2.77-.077,6.653-2.123,8.288-.51,.408-1.186,.554-1.814,.375-2.745-.781-4.391-3.076-4.689-6.037,1.375-.188,2.192-.997,3.447-2.268,1.56-1.581,3.803-1.566,5.179-.358Z" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="16.25"
          x2="10.376"
          y1="1.5"
          y2="7.374"
        />
      </g>
    </SvgIcon>
  );
}
export { useScreenWakeLock };
export { BroomIcon };
