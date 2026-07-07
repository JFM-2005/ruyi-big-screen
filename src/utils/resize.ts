const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

export interface ScaleResult {
  scale: number
  width: number
  height: number
}

export function calcScale(
  windowWidth: number,
  windowHeight: number,
  designWidth = DESIGN_WIDTH,
  designHeight = DESIGN_HEIGHT,
): ScaleResult {
  const scaleX = windowWidth / designWidth
  const scaleY = windowHeight / designHeight
  const scale = Math.min(scaleX, scaleY)

  return {
    scale,
    width: designWidth,
    height: designHeight,
  }
}

export function applyScale(element: HTMLElement, result: ScaleResult): void {
  element.style.width = `${result.width}px`
  element.style.height = `${result.height}px`
  element.style.transform = `scale(${result.scale})`
  element.style.transformOrigin = 'left top'
}

export function observeResize(element: HTMLElement, callback: () => void): () => void {
  const observer = new ResizeObserver(callback)
  observer.observe(element)
  return () => observer.disconnect()
}

export { DESIGN_WIDTH, DESIGN_HEIGHT }
