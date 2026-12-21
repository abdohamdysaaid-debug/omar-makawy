import React from 'react';

interface EmailLinkProps {
  email: string;
  href?: string;
  label?: string;
  className?: string;
  dir?: 'ltr' | 'rtl';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders a plain email link wrapped in Cloudflare <!--email_off--> comments
 * so Email Address Obfuscation does not replace it with [email protected] for
 * non-JS crawlers (e.g., Google Play Console reviewers / curl).
 */
export default function EmailLink({
  email,
  href,
  label,
  className = '',
  dir,
}: EmailLinkProps) {
  const safeHref = escapeHtml(href || `mailto:${email}`);
  const safeText = escapeHtml(label ?? email);
  const classAttr = className ? ` class="${escapeHtml(className)}"` : '';
  const dirAttr = dir ? ` dir="${dir}"` : '';

  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off--><a href="${safeHref}"${classAttr}${dirAttr}>${safeText}</a><!--/email_off-->`,
      }}
    />
  );
}
