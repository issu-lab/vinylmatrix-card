// Fallback for WebViews that can run the card but cannot resolve container units.
// Keep the same stylesheet/cascade, resolving sizes against this card, not the viewport.
export function legacyLayoutCss(source: string, width: number): string {
  return source.replace(/(-?(?:\d*\.)?\d+)cqi\b/g, (_, value) => `${Number(value) * width / 100}px`)
    .replace(/@container\s*\(max-width:\s*(\d+)px\)/g,
      (_, limit) => width <= Number(limit) ? '@media all' : '@media not all');
}

export function observeLegacyLayout(host: HTMLElement, source: string): () => void {
  if (CSS.supports('width', '1cqi') && CSS.supports('container-type', 'inline-size')) return () => {};
  const initialWidth = host.clientWidth;
  const root = host.shadowRoot!;
  const sheets = 'adoptedStyleSheets' in root ? Array.from(root.adoptedStyleSheets) : undefined;
  const originalStyles = Array.from(root.querySelectorAll('style'));
  // Adopted sheets outrank style elements at equal specificity. Replace the
  // originals, rather than layering a fallback below their pixel declarations.
  if (sheets) root.adoptedStyleSheets = [];
  originalStyles.forEach(style => style.remove());
  const style = document.createElement('style');
  style.dataset.legacyLayout = '';
  style.textContent = legacyLayoutCss(source, initialWidth);
  root.append(style);
  let previousWidth = -1;
  const update = () => {
    // clientWidth is untransformed and matches the content width of our borderless host.
    const width = host.clientWidth;
    if (!host.isConnected || !host.shadowRoot || width <= 0 || width === previousWidth) return;
    previousWidth = width;
    style.textContent = legacyLayoutCss(source, width);
    host.shadowRoot.append(style);
  };
  // Updating height-dependent CSS during ResizeObserver delivery can trigger
  // WebKit's undelivered-notification loop. Apply changes in the next frame.
  let frame: number | undefined;
  const scheduleUpdate = () => {
    if (frame !== undefined) return;
    frame = requestAnimationFrame(() => { frame = undefined; update(); });
  };
  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(scheduleUpdate);
  observer?.observe(host);
  window.addEventListener('resize', scheduleUpdate);
  update();
  return () => {
    observer?.disconnect(); window.removeEventListener('resize', scheduleUpdate);
    if (frame !== undefined) cancelAnimationFrame(frame);
    style.remove();
    if (sheets) root.adoptedStyleSheets = sheets;
    originalStyles.forEach(style => root.append(style));
  };
}
