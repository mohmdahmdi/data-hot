import type { Metadata } from 'next';
import { Roboto, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import 'react-toastify/dist/ReactToastify.css';
import ReactQueryProvider from '../providers/ReactQueryProvider';
import { AuthProvider } from '../providers/AuthProvider';
import { ToastContainer } from 'react-toastify';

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
  title: 'Datahot',
  description: 'Version-controlled datasets, Parquet-backed storage, and real lineage.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${robotoCondensed.variable} ${jetBrainsMono.variable} antialiased`}>
        <ReactQueryProvider>
          <AuthProvider>
            {children}
            <ToastContainer position="top-right" theme="light" />
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}