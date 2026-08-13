export function calculateImageTransform(containerDim, imageDim, zoom, panX, panY) {
  // Ensure zoom is bounded
  const safeZoom = Math.max(0.5, Math.min(3.0, zoom));
  
  // Calculate transform string
  return `scale(${safeZoom}) translate(${panX}px, ${panY}px)`;
}
