import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

// Leave the previous content in place only until its own exit transitions finish.
export function usePresence<T>(open: boolean, ref: RefObject<HTMLElement | null>, children: T) {
  const [mounted, setMounted] = useState(open);
  const previous = useRef(children);
  const leaving = mounted && !open;
  useLayoutEffect(() => {
    if (!leaving) previous.current = children;
  });
  useLayoutEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    if (!mounted) return;
    const transitions =
      ref.current
        ?.getAnimations?.()
        .filter(
          (a) =>
            'transitionProperty' in a &&
            ['opacity', 'transform', 'grid-template-rows'].includes(String(a.transitionProperty)),
        ) ?? [];
    if (!transitions.length) {
      setMounted(false);
      return;
    }
    let cancelled = false;
    Promise.allSettled(transitions.map((a) => a.finished)).then(() => {
      if (!cancelled) setMounted(false);
    });
    return () => {
      cancelled = true;
    };
  }, [open, mounted, ref]);
  return { present: open || mounted, leaving, content: leaving ? previous.current : children };
}

export function motionTime(element: Element, speed = 'base') {
  const value = getComputedStyle(element)
    .getPropertyValue('--air-duration-' + speed)
    .trim();
  return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000 || 0;
}

// One real marker follows the active control, including wrapped rows and varying label widths.
export function useIndicator(selector: string, underline = false) {
  const marker = useRef<HTMLSpanElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const el = marker.current;
    const group = el?.parentElement;
    if (!el || !group) return;
    const item = group.querySelector<HTMLElement>(selector);
    function measure(animate = false) {
      if (!el || !group) return;
      if (!item || !item.offsetWidth) {
        group.removeAttribute('data-air-indicator');
        previous.current = null;
        return;
      }
      const x = item.offsetLeft + (underline ? 8 : 0);
      const y = item.offsetTop + (underline ? item.offsetHeight - 1 : 0);
      const target = [underline, x, y, item.offsetWidth, item.offsetHeight].join(',');
      if (previous.current && el.dataset.target === target) {
        previous.current = item;
        return;
      }
      el.dataset.target = target;
      el.style.transitionProperty = animate ? 'transform, width, height' : 'none';
      el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      el.style.width = (underline ? Math.max(0, item.offsetWidth - 16) : item.offsetWidth) + 'px';
      el.style.height = (underline ? 2 : item.offsetHeight) + 'px';
      group.setAttribute('data-air-indicator', '');
      previous.current = item;
    }
    measure(!!previous.current && previous.current !== item);
    const observer = new ResizeObserver(() => measure());
    observer.observe(group);
    for (const child of group.children) if (child !== el) observer.observe(child);
    return () => observer.disconnect();
  });
  return marker;
}

// Offset positions ignore the in-flight animation. Include its remaining displacement on reversal.
export function useListMotion<T extends HTMLElement>(bottom = false) {
  const list = useRef<T>(null);
  const positions = useRef(new Map<HTMLElement, number>());
  useLayoutEffect(() => {
    const container = list.current;
    const next = new Map<HTMLElement, number>();
    const previous = positions.current;
    positions.current = next;
    if (!container) return;
    const origin = bottom ? container.offsetHeight : 0;
    const duration = motionTime(container);
    const easing = getComputedStyle(container).getPropertyValue('--air-ease').trim() || 'ease';
    for (const child of container.children) {
      if (child instanceof HTMLElement) next.set(child, child.offsetTop - origin);
    }
    for (const [item, y] of next) {
      const old = previous.get(item);
      if (!duration || old === undefined || old === y) continue;
      const running = item.getAnimations().find((a) => a.id === 'air-move');
      const offset = running ? parseFloat(getComputedStyle(item).translate.split(' ')[1]) || 0 : 0;
      running?.cancel();
      item.animate([{ translate: '0 ' + (old - y + offset) + 'px' }, { translate: '0 0' }], {
        id: 'air-move',
        duration,
        easing,
      });
    }
  });
  return list;
}

// Controlled tags and notifications can disappear in the same commit as the click.
// Only a non-interactive copy fades out, without delaying the owner's state change.
export function exitItem(node: HTMLElement | null) {
  if (!node) return;
  return () => {
    const parent = node.parentElement;
    if (!parent || !node.isConnected) return;
    const toast = node.classList.contains('air-toast');
    const duration = motionTime(node, toast ? 'exit' : 'fast');
    if (!duration) return;
    const { left, top, width, height } = node.getBoundingClientRect();
    if (!width || !height) return;
    const host = node.closest('dialog[open]') ?? document.body;
    const bottom = parent.classList.contains('air-toast-viewport--bottom-right');
    queueMicrotask(() => {
      if (node.isConnected || !host.isConnected || (!toast && !parent.isConnected)) return;
      const copy = node.cloneNode(true) as HTMLElement;
      copy.inert = true;
      copy.setAttribute('aria-hidden', 'true');
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      Object.assign(copy.style, {
        animation: 'none',
        pointerEvents: 'none',
        position: 'fixed',
        left: left + 'px',
        top: top + 'px',
        width: width + 'px',
        height: height + 'px',
        margin: 0,
        zIndex: 'var(--air-z-toast)',
      });
      host.appendChild(copy);
      const transform = toast ? 'translateY(' + (bottom ? 8 : -8) + 'px)' : 'scale(.88)';
      const effect = copy.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform },
        ],
        { duration, easing: 'ease-in' },
      );
      const remove = () => copy.remove();
      effect.finished.then(remove, remove);
    });
  };
}
