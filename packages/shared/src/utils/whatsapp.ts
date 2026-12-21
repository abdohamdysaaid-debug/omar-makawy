const ARABIC_INDIC_DIGITS = /[٠-٩]/g;
const EASTERN_ARABIC_DIGITS = /[۰-۹]/g;

/**
 * Normalizes a phone number into an international digits-only format suitable for `https://wa.me/<number>`.
 * Automatically applies Egypt's country code (+20) when missing:
 * - "01012345678"    -> "201012345678"
 * - "1012345678"     -> "201012345678"
 * - "+201012345678"  -> "201012345678"
 * - "+2001012345678" -> "201012345678"
 * - "00201012345678" -> "201012345678"
 * - "201012345678"   -> "201012345678"
 * - "+966501234567"  -> "966501234567" (preserves other international numbers)
 */
export function formatWhatsAppNumber(phone?: string | null): string {
  if (!phone) return '';

  const trimmed = String(phone)
    .replace(ARABIC_INDIC_DIGITS, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(EASTERN_ARABIC_DIGITS, (d) => String(d.charCodeAt(0) - 0x06f0))
    .trim();

  const hasPlus = trimmed.startsWith('+');
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';

  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }

  // Handle mistakenly typed +2001xxxxxxxxx or 2001xxxxxxxxx
  if (/^2001[0125]\d{8}$/.test(digits)) {
    return `20${digits.slice(3)}`;
  }

  // Standard Egyptian mobile already prefixed with 20
  if (/^201[0125]\d{8}$/.test(digits)) {
    return digits;
  }

  // Local Egyptian mobile starting with 01 (11 digits) -> prepend 2 (result: 201...)
  if (/^01[0125]\d{8}$/.test(digits)) {
    return `2${digits}`;
  }

  // Local Egyptian mobile missing leading 0 (10 digits starting with 10/11/12/15)
  if (!hasPlus && /^1[0125]\d{8}$/.test(digits)) {
    return `20${digits}`;
  }

  // Any other local number starting with a leading 0 -> prepend 2
  if (!hasPlus && digits.startsWith('0')) {
    return `2${digits}`;
  }

  return digits;
}

/**
 * Returns a ready-to-open WhatsApp URL (`https://wa.me/201...`).
 * Returns `#` if the phone number is empty or invalid.
 */
export function formatWhatsAppUrl(phone?: string | null, message?: string): string {
  const normalized = formatWhatsAppNumber(phone);
  if (!normalized) return '#';
  const base = `https://wa.me/${normalized}`;
  if (message && message.trim()) {
    return `${base}?text=${encodeURIComponent(message.trim())}`;
  }
  return base;
}

/**
 * Formats a WhatsApp number for UI display with a leading `+` (e.g., `+201012345678`).
 */
export function formatWhatsAppDisplay(phone?: string | null): string {
  const normalized = formatWhatsAppNumber(phone);
  return normalized ? `+${normalized}` : '';
}
