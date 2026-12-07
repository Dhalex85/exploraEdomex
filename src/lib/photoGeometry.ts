/** Cover the viewport without changing the photograph's original aspect ratio. */
export function photoGeometry(width: number, height: number, ratio: number, complete: boolean, focalX = .5) {
  if (complete || width <= 0 || height <= 0 || ratio <= 0) return { scale: 1, x: 0 };
  const frameRatio = width / height;
  const scale = Math.max(frameRatio / ratio, ratio / frameRatio) * 1.002;
  const containedWidth = Math.min(width, height * ratio);
  const overflow = Math.max(0, containedWidth * scale - width);
  return { scale, x: (.5 - Math.max(0, Math.min(1, focalX))) * overflow };
}
