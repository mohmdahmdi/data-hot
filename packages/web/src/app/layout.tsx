import type { Metadata } from 'next';
import { Roboto, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import 'react-toastify/dist/ReactToastify.css';
import 'katex/dist/katex.min.css';
import ReactQueryProvider from '../providers/ReactQueryProvider';
import { AuthProvider } from '../providers/AuthProvider';
import { ThemeProvider } from '../providers/ThemeProvider';
import { ThemedToasts } from '../providers/ThemedToasts';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

const robotoCondensed = Roboto({
  variable: '--font-roboto-condensed',
  subsets: ['latin'],
  weight: "variable",
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono', // Note: hyphen (-) 
  weight: "variable",
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DataHot — version control for datasets',
  description:
    'Publish versioned datasets, collect rows through public forms, and review every contribution before it goes live. Parquet-backed storage. No CSV emails.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`${robotoCondensed.variable} ${jetBrainsMono.variable} antialiased`}>
        <ThemeProvider>
          <ReactQueryProvider>
            <AuthProvider>
              {children}
              <ThemedToasts />
            </AuthProvider>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}