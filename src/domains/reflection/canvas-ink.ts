export function imageDataHasInk(data: Uint8ClampedArray): boolean {
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] !== 0) return true;
  }
  return false;
}

export function canvasHasInk(canvas: HTMLCanvasElement | null): boolean {
  if (!canvas) return false;
  const context = canvas.getContext("2d");
  if (!context) return false;
  return imageDataHasInk(context.getImageData(0, 0, canvas.width, canvas.height).data);
}
