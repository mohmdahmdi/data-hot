'use client';

import React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../../providers/ThemeProvider';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex items-center justify-center w-7 h-7 rounded-full text-foreground-muted hover:text-foreground hover:bg-surface-secondary transition-colors"
    >
      {theme === 'dark' ? <FaSun /> : <FaMoon />}
    </button>
  );
};

export default ThemeToggle;
