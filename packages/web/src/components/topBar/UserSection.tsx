'use client';

import React, { useMemo, useState } from 'react';
import { FaChevronDown, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/notionists.json' with { type: 'json' };
import { useAuth } from '@/hooks/useAuth';

const style = new Style(definition);

const UserSection = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const svg = useMemo(() => {
    const avatar = new Avatar(style, {
      seed: user?.username || 'guest',
      backgroundColor: '#f3f4f6',
    });
    return avatar.toString();
  }, [user?.username]);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="px-3 my-1 border-l border-border flex items-center justify-center gap-x-2 text-foreground-muted"
      >
        <div className="w-8 h-8" dangerouslySetInnerHTML={{ __html: svg }} />
        <p>{user?.username || 'Guest'}</p>
        <FaChevronDown size={10} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-44 border border-border bg-surface shadow-md z-20 text-sm">
            <a
              href={user ? `/profile` : '#'}
              className="flex items-center gap-x-2 px-3 py-2 text-foreground-muted hover:bg-surface-secondary"
            >
              <FaUser className="text-xs" />
              Profile
            </a>
            <button
              onClick={() => {
                setOpen(false);
                void logout();
              }}
              className="flex w-full items-center gap-x-2 px-3 py-2 text-left text-red-600 hover:bg-red-500/10"
            >
              <FaSignOutAlt className="text-xs" />
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserSection;
