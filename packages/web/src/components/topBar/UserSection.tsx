import React from 'react';
import { FaChevronDown, FaUser } from 'react-icons/fa';

const UserSection = ({ username }: { username: string }) => {
  return (
    <div className="px-3 my-1 border-l border-neutral-300 flex items-center justify-center gap-x-2 text-neutral-400">
      <FaUser />
      <p>{username}</p>
      <FaChevronDown size={10} />
    </div>
  );
};

export default UserSection;
