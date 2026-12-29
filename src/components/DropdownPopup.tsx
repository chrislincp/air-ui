import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn';

export interface DropdownPopupProps {
  open: boolean;
  anchor: RefObject<HTMLElement | null>;
  id: string;
  activeId?: string;
  label: string;
  role?: 'listbox' | 'group' | 'dialog' | 'tooltip' | 'menu';
  width?: number;
  maxHeight?: number;
  className?: string;
  onDismiss: () => void;
  children: ReactNode;
}

export function DropdownPopup({
  open,
  anchor,
  id,
  activeId,
  label,
  role = 'listbox',
  width: popupWidth,
  maxHeight = 280,
  className,
  onDismiss,
  children,
}: DropdownPopupProps) {
  const list = useRef<HTMLDivElement>(null);
  const dismiss = useRef(onDismiss);
  const reposition = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    dismiss.current = onDismiss;
    if (open) reposition.current?.();
  });

  useLayoutEffect(() => {
    const trigger = anchor.current;
    const menu = list.current;
    if (!open || !trigger || !menu) return;
    const viewport = window.visualViewport;
    const margin = 8;
    const gap = 5;

    function position() {
      if (!trigger || !menu) return;
      const rect = trigger.getBoundingClientRect();
      const left = viewport?.offsetLeft ?? 0;
      const top = viewport?.offsetTop ?? 0;
      const width = viewport?.width ?? document.documentElement.clientWidth;
      const height = viewport?.height ?? document.documentElement.clientHeight;
      const bottom = top + height;
      if (!rect.width || rect.bottom <= top || rect.top >= bottom) {
        dismiss.current();
        return;
      }
      const menuWidth = Math.min(
        popupWidth ?? Math.max(rect.width, 200),
        Math.max(0, width - margin * 2),
      );
      menu.style.width = `${menuWidth}px`;
      menu.style.left = `${Math.max(
        left + margin,
        Math.min(rect.left, left + width - margin - menuWidth),
      )}px`;
      const below = Math.max(0, bottom - margin - rect.bottom - gap);
      const above = Math.max(0, rect.top - gap - top - margin);
      const cappedHeight = maxHeight;
      const upwards = below < Math.min(menu.scrollHeight + 4, cappedHeight) && above > below;
      menu.style.maxHeight = `${Math.min(cappedHeight, upwards ? above : below)}px`;
      menu.style.top = `${upwards ? rect.top - gap - menu.offsetHeight : rect.bottom + gap}px`;
    }

    function repositionOnScroll(event: Event) {
      if (event.target instanceof Node && menu?.contains(event.target)) return;
      position();
    }

    function dismissOutside(event: Event) {
      const path = event.composedPath();
      if (trigger && menu && !path.includes(trigger) && !path.includes(menu)) {
        dismiss.current();
      }
    }

    reposition.current = position;
    position();
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      dismiss.current();
      if (role !== 'tooltip') trigger?.focus({ preventScroll: true });
    }
    if (role === 'dialog' || role === 'menu') {
      (
        menu.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), a[href]') ??
        menu
      ).focus({ preventScroll: true });
    }
    document.addEventListener('keydown', escape);
    const observer = new ResizeObserver(position);
    observer.observe(trigger);
    observer.observe(menu);
    document.addEventListener('pointerdown', dismissOutside, true);
    document.addEventListener('focusin', dismissOutside, true);
    window.addEventListener('scroll', repositionOnScroll, true);
    window.addEventListener('resize', position);
    viewport?.addEventListener('resize', position);
    viewport?.addEventListener('scroll', position);
    return () => {
      document.removeEventListener('keydown', escape);
      reposition.current = null;
      observer.disconnect();
      document.removeEventListener('pointerdown', dismissOutside, true);
      document.removeEventListener('focusin', dismissOutside, true);
      window.removeEventListener('scroll', repositionOnScroll, true);
      window.removeEventListener('resize', position);
      viewport?.removeEventListener('resize', position);
      viewport?.removeEventListener('scroll', position);
    };
  }, [open, anchor, role, popupWidth, maxHeight]);

  useLayoutEffect(() => {
    const menu = list.current;
    if (!open || !menu || !activeId) return;
    const option = document.getElementById(activeId);
    if (!option || !menu.contains(option)) return;
    option.scrollIntoView({ block: 'nearest' });
  }, [open, activeId]);

  if (!open) return null;
  return createPortal(
    <div
      ref={list}
      className={cn('air-dropdown', className)}
      role={role}
      tabIndex={role === 'dialog' || role === 'menu' ? -1 : undefined}
      id={id}
      aria-label={label}
      onMouseDown={(e) => {
        if (role === 'listbox' && !(e.target instanceof HTMLInputElement)) e.preventDefault();
      }}
    >
      {children}
    </div>,
    anchor.current?.closest('dialog[open]') ?? document.body,
  );
}
