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
    <div className="border border-gray-300 bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[10px] tracking-widest text-gray-500">
          <FaGlobe className="text-gray-400" />■ SHARE TO COMMUNITIES
        </p>
        <label className="flex items-center gap-2 text-xs text-gray-600">
          Public
          <Switch value={form.isPublic} onChange={onTogglePublic} size="sm" />
        </label>
      </div>

      {form.isPublic ? (
        <div className="mt-4 flex flex-col gap-y-3">
          <p className="text-xs text-gray-500">
            Anyone with this link can view the form. Submitting still requires signing in, so every
            record stays attributed to a contributor.
          </p>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Community / channel tag <span className="text-gray-400">(optional)</span>
            </label>
            <input
              className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-black"
              placeholder="e.g. reddit, discord, newsletter"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
            />
          </div>
          <div className="flex border border-gray-300">
            <span className="flex-1 truncate px-3 py-2 font-jetbrains text-xs text-gray-700">
              {link}
            </span>
            <button
              onClick={() => void copyLink()}
              className="flex items-center gap-1.5 bg-black px-3 text-xs text-white hover:bg-neutral-800"
            >
              {copied ? <FaCheck size={10} /> : <FaCopy size={10} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-[11px] text-gray-400">
            Tag a different link per community to see where submissions come from in the Data
            Gateway.
          </p>
        </div>
      ) : (
        <p className="mt-4 text-xs text-gray-500">
          Turn this on to get a shareable link you can post to communities to help scale this
          dataset.
        </p>
      )}
    </div>
  );
};

export default ShareFormPanel;
