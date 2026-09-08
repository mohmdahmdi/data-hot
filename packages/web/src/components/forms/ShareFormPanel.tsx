'use client';

import { useState } from 'react';
import { FaCheck, FaCopy, FaGlobe } from 'react-icons/fa';
import { Switch } from '@/components/Switch';
import { DatasetForm } from '@/types/forms';
import { successMessage } from '@/utils/toasts';

const ShareFormPanel = ({
  form,
  onTogglePublic,
}: {
  form: DatasetForm;
  onTogglePublic: (isPublic: boolean) => void;
}) => {
  const [channel, setChannel] = useState('');
  const [copied, setCopied] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${baseUrl}/forms/${form.id}${channel.trim() ? `?channel=${encodeURIComponent(channel.trim())}` : ''}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      successMessage('Link copied');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable — nothing to fall back to safely
    }
  };

  return (
    <div className="border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[10px] tracking-widest text-foreground-muted">
          <FaGlobe className="text-foreground-muted" />■ SHARE TO COMMUNITIES
        </p>
        <label className="flex items-center gap-2 text-xs text-foreground-muted">
          Public
          <Switch value={form.isPublic} onChange={onTogglePublic} size="sm" />
        </label>
      </div>

      {form.isPublic ? (
        <div className="mt-4 flex flex-col gap-y-3">
          <p className="text-xs text-foreground-muted">
            Anyone with this link can view the form. Submitting still requires signing in, so every
            record stays attributed to a contributor.
          </p>
          <div>
            <label className="mb-1 block text-xs font-medium text-foreground-muted">
              Community / channel tag <span className="text-foreground-muted">(optional)</span>
            </label>
            <input
              className="w-full border border-border px-3 py-2 text-sm text-foreground outline-none focus:border-foreground"
              placeholder="e.g. reddit, discord, newsletter"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
            />
          </div>
          <div className="flex border border-border">
            <span className="flex-1 truncate px-3 py-2 font-jetbrains text-xs text-foreground">
              {link}
            </span>
            <button
              onClick={() => void copyLink()}
              className="flex items-center gap-1.5 bg-foreground px-3 text-xs text-background hover:opacity-80"
            >
              {copied ? <FaCheck size={10} /> : <FaCopy size={10} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-[11px] text-foreground-muted">
            Tag a different link per community to see where submissions come from in the Data
            Gateway.
          </p>
        </div>
      ) : (
        <p className="mt-4 text-xs text-foreground-muted">
          Turn this on to get a shareable link you can post to communities to help scale this
          dataset.
        </p>
      )}
    </div>
  );
};

export default ShareFormPanel;
