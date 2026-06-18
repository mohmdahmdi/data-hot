import React from 'react';
import { FaChevronDown, FaUser } from 'react-icons/fa';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/notionists.json' with { type: 'json' };

const UserSection = ({ username }: { username: string }) => {
  const style = new Style(definition);
  // eslint-disable-next-line react-hooks/purity
  const avatar = new Avatar(style, { seed: Math.random().toString(), backgroundColor: '#f3f4f6' });
  const svg = avatar.toString();
  return (
    <div className="px-3 my-1 border-l border-neutral-300 flex items-center justify-center gap-x-2 text-neutral-400">
      <div className="w-8 h-8" dangerouslySetInnerHTML={{ __html: svg }} />
      <p>{username}</p>
      <FaChevronDown size={10} />
    </div>
  );
};

export default UserSection;
