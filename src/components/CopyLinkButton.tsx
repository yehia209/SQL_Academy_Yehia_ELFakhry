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
}

export default function CopyLinkButton({ lessonId, challengeId }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const hash = challengeId ? labsHash(challengeId) : lessonId ? lessonHash(lessonId) : '#/';
  const url = shareUrl(hash);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const field = document.createElement('textarea');
      field.value = url;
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
      {copied ? 'Copied' : 'Copy link'}
    </button>
  );
}
