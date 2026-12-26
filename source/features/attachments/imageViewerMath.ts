export const INITIAL_VIEW = {
  scale: 1,
  x: 0,
  y: 0,
};

export const clamp = (value: any, minimum: any, maximum: any) =>
  Math.min(maximum, Math.max(minimum, value));

export function zoomAtPoint({ view, scale, point }: { view: any; scale: any; point: any }) {
  const nextScale = clamp(scale, 1, 8);
  const scaleRatio = nextScale / view.scale;
  return {
    scale: nextScale,
    x: point.x - (point.x - view.x) * scaleRatio,
    y: point.y - (point.y - view.y) * scaleRatio,
  };
}

export function clampPan({
  view,
  imageSize,
  stageSize,
}: {
  view: any;
  imageSize: any;
  stageSize: any;
}) {
  const maxOffsetX = Math.max(0, (imageSize.width * view.scale - stageSize.width) / 2);
  const maxOffsetY = Math.max(0, (imageSize.height * view.scale - stageSize.height) / 2);
  return {
    ...view,
    x: clamp(view.x, -maxOffsetX, maxOffsetX),
    y: clamp(view.y, -maxOffsetY, maxOffsetY),
  };
}

export const getDistance = (point: any, otherPoint: any) =>
  Math.hypot(point.x - otherPoint.x, point.y - otherPoint.y);

export const getMidpoint = (firstPoint: any, secondPoint: any) => ({
  x: (firstPoint.x + secondPoint.x) / 2,
  y: (firstPoint.y + secondPoint.y) / 2,
});
