/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Copy link
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { useState } from 'react';
import Icon from './Icon';
import { labsHash, lessonHash, shareUrl } from '../lib/links';

interface CopyLinkButtonProps {
  lessonId?: string;
  challengeId?: string;
  /** What the link opens, so the pasted message says what it is. */
  title?: string;
  label?: string;
  /** An explicit route, for pages that are not a lesson or a challenge. */
  hash?: string;
}

export default function CopyLinkButton({ lessonId, challengeId, title, label, hash: explicitHash }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const hash = explicitHash ?? (challengeId ? labsHash(challengeId) : lessonId ? lessonHash(lessonId) : '#/');
  const url = shareUrl(hash);
  const message = title ? `${title}\n${url}` : url;

  const copy = async () => {
    // phones get the native share sheet; everything else copies the message
    if (typeof navigator.share === 'function' && window.innerWidth < 768) {
      try {
        await navigator.share({ title: title ?? 'SQL Academy', url });
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
        return;
      } catch {
        /* they dismissed it; fall through to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const field = document.createElement('textarea');
      field.value = message;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      document.body.removeChild(field);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={copy} className="badge mono cursor-pointer" title={url}>
      <Icon name="external" size={11} />
      {copied ? 'Copied' : label ?? 'Copy link'}
    </button>
  );
}
