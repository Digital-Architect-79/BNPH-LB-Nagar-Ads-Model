/**
 * The three things worth counting: a tap on Call, a tap on WhatsApp and a valid form.
 * This file only announces them. src/scripts/tracking.ts listens, and only a build made with TRACKING=on includes it.
 */
export type ActionKind = 'call' | 'whatsapp' | 'form';

type Listener = (kind: ActionKind) => void;
const heard: ActionKind[] = [];
const listeners: Listener[] = [];

export function announce(kind: ActionKind): void {
  heard.push(kind);
  listeners.forEach((listener) => listener(kind));
}

/** Also passes on what happened before the listener was ready. */
export function onAction(listener: Listener): void {
  heard.forEach(listener);
  listeners.push(listener);
}

/** One announcement per tap on a link marked data-action="call" or "whatsapp". */
export function watchTaps(): void {
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-action]') : null;
    if (link) announce(link.dataset.action as ActionKind);
  });
}
