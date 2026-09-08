'use client';

import { ToastContainer } from 'react-toastify';
import { useTheme } from './ThemeProvider';

export function ThemedToasts() {
  const { theme } = useTheme();
  return <ToastContainer position="top-right" theme={theme} />;
}
