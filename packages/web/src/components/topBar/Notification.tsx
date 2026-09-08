import React from 'react';
import { FaBell } from 'react-icons/fa';

const Notification = () => {
  return (
    <div className="flex items-center justify-center px-2 py-1 shadow-sm gap-x-1">
      <FaBell />
      <span className="w-4 h-4 flex items-center justify-center text-xs bg-foreground text-background">9</span>
    </div>
  );
};

export default Notification;
