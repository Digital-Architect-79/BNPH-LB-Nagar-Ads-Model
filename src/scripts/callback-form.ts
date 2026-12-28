/**
 * The call-back form. It checks the three fields, then opens WhatsApp with the request typed, inside the same tap.
 * The name and number go to WhatsApp and nowhere else: not to this site, its addresses, the console or the trackers.
 */
import { callbackMessage, cleanName, whatsappUrl } from '../lib/lead';
import { normaliseMobile, spaced } from '../lib/phone';
import { announce } from './actions';

const input = (id: string) => document.getElementById(id) as HTMLInputElement;

/** Opens WhatsApp in a new tab, or in this one when the browser blocks new tabs. */
function openWhatsApp(url: string): void {
  let tab: Window | null = null;
  try {
    tab = window.open(url, '_blank');
  } catch {
    /* Some in-app browsers throw instead of returning nothing. */
  }
  if (tab) tab.opener = null;
  else location.href = url;
}

/** A double tap on "Request a call back" must not press what appears in its place. */
function ignoreTaps(milliseconds: number): void {
  const stop = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  document.addEventListener('click', stop, true);
  setTimeout(() => document.removeEventListener('click', stop, true), milliseconds);
}

export function setUpCallbackForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-callback-form]');
  const sent = document.querySelector<HTMLElement>('[data-callback-sent]');
  if (!form || !sent) return;
  // Our own messages replace the browser's.
  form.noValidate = true;

  /** The page's WhatsApp code and page code, and our number. */
  const { lead = '', ref = '', whatsapp = '' } = document.body.dataset;
  const name = input('callback-name');
  const mobile = input('callback-mobile');
  const consent = input('callback-consent');
  const trap = input('callback-extra');
  let request = '';

  const checks = [
    { field: name, message: 'Enter your name', valid: () => /\p{L}/u.test(cleanName(name.value)) },
    { field: mobile, message: 'Enter a 10-digit mobile number', valid: () => normaliseMobile(mobile.value) !== null },
    { field: consent, message: 'Tick the box so we can contact you', valid: () => consent.checked },
  ];

  /** Shows or clears the message next to a field. True when the field is fine. */
  const check = ({ field, message, valid }: (typeof checks)[number]): boolean => {
    const ok = valid();
    const note = document.getElementById(`${field.id}-error`);
    if (note) {
      note.textContent = ok ? '' : message;
      note.hidden = ok;
    }
    field.setAttribute('aria-invalid', String(!ok));
    return ok;
  };

  // A message goes away as soon as its field is right.
  for (const item of checks) {
    item.field.addEventListener('input', () => {
      if (item.field.getAttribute('aria-invalid') === 'true' && item.valid()) check(item);
    });
  }

  const showSent = () => {
    form.hidden = true;
    sent.hidden = false;
    sent.querySelector('h2')?.focus();
    ignoreTaps(600);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const wrong = checks.filter((item) => !check(item));
    if (wrong[0]) {
      wrong[0].field.focus();
      return;
    }
    // Only programs fill in the hidden field. They get the same screen, and nothing opens or counts.
    if (trap.value) {
      showSent();
      return;
    }
    const digits = normaliseMobile(mobile.value) ?? '';
    request = whatsappUrl(
      whatsapp,
      callbackMessage({ code: lead, name: cleanName(name.value), mobile: spaced(digits), ref }),
    );
    announce('form');
    showSent();
    openWhatsApp(request);
  });

  // Not marked with data-action, so opening WhatsApp again never counts as a second lead.
  sent.querySelector('[data-callback-reopen]')?.addEventListener('click', () => {
    if (request) openWhatsApp(request);
  });

  // Buttons that lead to the form also put the cursor in its first field, once the browser has made its jump.
  // Not on touch screens: the keyboard would open and cover half of the form.
  if (matchMedia('(hover: hover)').matches) {
    for (const link of document.querySelectorAll('a[href="#call-back"]')) {
      link.addEventListener('click', () => setTimeout(() => name.focus({ preventScroll: true })));
    }
  }
}
