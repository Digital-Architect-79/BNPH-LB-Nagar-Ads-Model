/**
 * The call-back form. It checks the three fields, then opens WhatsApp with the request typed, inside the same tap.
 * The name and number go to WhatsApp and nowhere else: not to this site, its addresses, the console or the trackers.
 */
import { callbackMessage, cleanName, whatsappUrl } from '../lib/lead';
import { normaliseMobile, spaced } from '../lib/phone';
import { announce } from './actions';
import { pageCode, source, whatsappNumber } from './visit';

const input = (id: string) => document.getElementById(id) as HTMLInputElement;

/** Opens WhatsApp in a new tab, or in this one when the browser blocks new tabs. */
function openWhatsApp(url: string): void {
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else location.href = url;
}

export function setUpCallbackForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-callback-form]');
  const sent = document.querySelector<HTMLElement>('[data-callback-sent]');
  if (!form || !sent) return;
  // Our own messages replace the browser's.
  form.noValidate = true;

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
    if (ok) field.removeAttribute('aria-invalid');
    else field.setAttribute('aria-invalid', 'true');
    return ok;
  };

  // A message goes away as soon as its field is right.
  for (const item of checks) {
    item.field.addEventListener('input', () => {
      if (item.field.hasAttribute('aria-invalid') && item.valid()) check(item);
    });
  }

  const showSent = () => {
    form.hidden = true;
    sent.hidden = false;
    sent.querySelector('h2')?.focus();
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
      whatsappNumber,
      callbackMessage({ source, name: cleanName(name.value), mobile: spaced(digits), ref: pageCode }),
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
