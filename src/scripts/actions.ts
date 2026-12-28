/**
 * The things worth counting: a tap on Call, a tap on WhatsApp and a valid form.
 * This file only announces them. src/scripts/tracking.ts listens, and only on the hospital's own address.
 */

/** A call carries the last five digits of the number that was tapped: call_58886. */
export type ActionKind = 'whatsapp' | 'form' | `call_${string}`;

type Listener = (kind: ActionKind) => void;
const heard: ActionKind[] = [];
const listeners: Listener[] = [];

export function announce(kind: ActionKind): void {
  heard.push(kind);
  for (const listener of listeners) {
    try {
      listener(kind);
    } catch {
      /* Counting may fail. Calling and WhatsApp may not. */
    }
  }
}

/** Also passes on what happened before the listener was ready. */
export function onAction(listener: Listener): void {
  heard.forEach(listener);
  listeners.push(listener);
}

/** One announcement per tap on a link marked data-action="call" or "whatsapp". */
export function watchTaps(): void {
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-action]') : null;
    if (link) announce(link.dataset.action === 'whatsapp' ? 'whatsapp' : `call_${link.href.slice(-5)}`);
  });
}
