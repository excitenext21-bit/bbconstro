export const SALES_EMAIL = 'sales@bnbconstro.com';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${SALES_EMAIL}`;

export interface SendFormEmailParams {
  subject: string;
  replyTo?: string;
  fields: Record<string, string>;
}

/**
 * Sends form submission details to sales@bnbconstro.com via FormSubmit AJAX API.
 * Note: On the very first submission from a live domain, FormSubmit sends a one-time
 * activation email to sales@bnbconstro.com to verify inbox ownership.
 */
export async function sendFormEmail({
  subject,
  replyTo,
  fields,
}: SendFormEmailParams): Promise<void> {
  const payload: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    ...fields,
  };

  if (replyTo && replyTo.trim()) {
    payload._replyto = replyTo.trim();
  }

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }

  const data = await response.json().catch(() => null);
  if (data && (data.success === false || data.success === 'false')) {
    throw new Error(data.message || 'Unable to send email at this moment.');
  }
}
