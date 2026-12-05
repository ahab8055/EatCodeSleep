import { validateContactForm } from '@/lib/contact-form-validation';
import { submitContactForm } from '@/lib/contact-form-submit';
import type { ContactFormErrors, ContactFormPayload } from '@/types/contact';

function readPayload(form: HTMLFormElement): ContactFormPayload {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? '');
  return {
    buildType: get('buildType'),
    projectStage: get('projectStage'),
    budget: get('budget'),
    name: get('name'),
    email: get('email'),
    company: '',
    description: get('description'),
    timeline: '',
    source: 'contact-page',
  };
}

function showErrors(form: HTMLFormElement, errors: ContactFormErrors): void {
  form.querySelectorAll<HTMLElement>('[data-error]').forEach((el) => {
    const message = errors[el.dataset.error as keyof ContactFormErrors];
    el.textContent = message ?? '';
    el.hidden = !message;
  });
  for (const field of ['name', 'email', 'description'] as const) {
    form
      .querySelector(`[name="${field}"]`)
      ?.setAttribute('aria-invalid', String(Boolean(errors[field])));
  }
}

/** Single-step project builder: validate, submit, report inline. */
export function initContactForm(form: HTMLFormElement): void {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const payload = readPayload(form);
    const errors = validateContactForm(payload);
    showErrors(form, errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    if (submit) submit.disabled = true;
    const result = await submitContactForm(payload);
    if (submit) submit.disabled = false;

    if (status) {
      status.textContent = result.message;
      status.hidden = false;
    }
    if (result.ok) form.reset();
  });
}
