// Public values only. Never put secrets into VITE_ environment variables.
const hostedEnquiry = 'https://docs.google.com/forms/d/e/1FAIpQLSdFKWq1ojAeCN217B0BKPIlvlt4LUUxuhxf0WmGqXTq5eNVaQ/viewform';
// The on-page enquiry form posts straight to the same Google Form, so responses still land where they always did.
export const ENQUIRY_ACTION = hostedEnquiry.replace(/viewform$/, 'formResponse');
export const ENQUIRY_FALLBACK_URL = hostedEnquiry;
export const ENQUIRY_FIELDS = { name: 'entry.1395438875', business: 'entry.899738670', email: 'entry.873934759', phone: 'entry.343597103', industry: 'entry.349162794', task: 'entry.913858987' };
function httpsUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; }
  catch { return ''; }
}
const booking = httpsUrl(import.meta.env.VITE_BOOKING_URL || '');
export const HAS_BOOKING = Boolean(booking);
export const CONTACT_URL = booking || '#contact';
export const CONTACT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(import.meta.env.VITE_CONTACT_EMAIL || '') ? import.meta.env.VITE_CONTACT_EMAIL : '';
export const FOUNDER_NAME = (import.meta.env.VITE_FOUNDER_NAME || '').trim();
const phone = (import.meta.env.VITE_CONTACT_PHONE || '').trim();
export const CONTACT_PHONE = /^\+?[\d\s().-]{10,20}$/.test(phone) ? phone : '';
export const PHONE_HREF = CONTACT_PHONE ? `tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}` : '';
const photo = (import.meta.env.VITE_FOUNDER_PHOTO || '').trim();
export const FOUNDER_PHOTO = /^\/[\w./-]+\.(webp|jpe?g|png|avif)$/i.test(photo) ? photo : httpsUrl(photo);
