/*
  Segmented controls (the viewer's field toggle and CFD | PINO two-state,
  the scrubber's field toggle): the pressed segment's signal underline is
  one bar on the fieldset that slides to the newly pressed segment instead
  of swapping between them. This hook measures the pressed button and writes
  its box to --seg-x, --seg-y and --seg-w on the fieldset, then marks the
  fieldset with data-ind; the stylesheet draws the bar from those and drops
  the per-button underline. Without the mark (no JavaScript yet, nothing
  pressed) each button keeps its own underline, so the control never reads
  unselected. The bar sits inside the button's 1px border, where the inset
  underline sat.
*/
import { useEffect, type RefObject } from 'react';

export function useSegmentIndicator(ref: RefObject<HTMLElement | null>, key: string): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const pressed = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!pressed || pressed.offsetWidth === 0) {
        delete el.dataset.ind;
        return;
      }
      el.style.setProperty('--seg-x', `${pressed.offsetLeft + 1}px`);
      el.style.setProperty('--seg-y', `${pressed.offsetTop + pressed.offsetHeight - 3}px`);
      el.style.setProperty('--seg-w', `${pressed.offsetWidth - 2}px`);
      el.dataset.ind = '';
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, key]);
}
