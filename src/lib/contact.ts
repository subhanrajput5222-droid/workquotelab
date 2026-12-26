export const CONTACT_INFO = {
  person: 'Sher Ibrahim',
  email: 'subhanrajput5222@gmail.com',
  phone: '03711434684',
  website: 'https://www.workquotelab.online/',
  websiteDisplay: 'www.workquotelab.online',
} as const;

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactSendResult =
  | { status: 'sent' }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

const MIN_LENGTH = {
  name: 2,
  subject: 3,
  message: 12,
};

export function validateContactForm(payload: ContactSubmissionPayload): string | null {
  if (payload.name.trim().length < MIN_LENGTH.name) {
    return 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (payload.subject.trim().length < MIN_LENGTH.subject) {
    return 'Please enter a brief subject for your message.';
  }
  if (payload.message.trim().length < MIN_LENGTH.message) {
    return 'Please include a message (at least 12 characters).';
  }
  if (payload.message.trim().length > 5000) {
    return 'Please keep your message under 5,000 characters.';
  }
  return null;
}

function getSafeContactEndpoint(): string | null {
  const raw = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();
  if (!raw) return null;
  if (raw.startsWith('/api/')) return raw;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function isContactEndpointConfigured(): boolean {
  return getSafeContactEndpoint() !== null;
}

export function buildMailtoHref(payload?: Partial<ContactSubmissionPayload>): string {
  const subject = payload?.subject?.trim() || 'WorkQuoteLab inquiry';
  const bodyLines = [
    payload?.message?.trim() || '',
    '',
    payload?.name?.trim() ? `Name: ${payload.name.trim()}` : '',
    payload?.email?.trim() ? `Reply-to: ${payload.email.trim()}` : '',
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
    .join('\n');

  const params = new URLSearchParams();
  params.set('subject', subject);
  if (bodyLines.trim()) {
    params.set('body', bodyLines.trim());
  }
  return `mailto:${CONTACT_INFO.email}?${params.toString()}`;
}

export async function sendContactMessage(payload: ContactSubmissionPayload): Promise<ContactSendResult> {
  const endpoint = getSafeContactEndpoint();
  if (!endpoint) {
    return {
      status: 'unconfigured',
      message: `No automated email endpoint is configured in this build yet. You can email ${CONTACT_INFO.person} directly at ${CONTACT_INFO.email}, or connect VITE_CONTACT_ENDPOINT before rebuilding.`,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim(),
        _subject: `[WorkQuoteLab] ${payload.subject.trim()}`,
        message: payload.message.trim(),
        source: CONTACT_INFO.website,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `The email service returned an error (HTTP ${response.status}). Please try again later or email ${CONTACT_INFO.email} directly.`,
      };
    }

    return { status: 'sent' };
  } catch {
    return {
      status: 'error',
      message: `Could not reach the email delivery endpoint. Please check your connection or email ${CONTACT_INFO.email} directly.`,
    };
  }
}
