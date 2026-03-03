import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'FraudGuard – AI Internship Risk Platform',
  description: 'AI-driven internship fraud detection and self-healing risk management system',
};

/**
 * Inline script that runs BEFORE React hydration to prevent flash-of-light-theme.
 * Reads the stored dark mode preference from localStorage and sets .dark on <html>.
 */
const darkModeScript = `
(function(){
  try {
    var dm = localStorage.getItem('fraudguard-dark');
    if (dm === 'true') document.documentElement.classList.add('dark');
  } catch(e){}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-FOUT script – must be synchronous, inline, before body */}
        <script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <div className="flex min-h-screen bg-slate-100 dark:bg-[#0b1120] transition-colors duration-200">
          <Sidebar />
          {/* Push content past fixed sidebar */}
          <div className="flex-1 ml-60 flex flex-col min-h-screen bg-slate-100 dark:bg-[#0b1120] transition-colors duration-200">
            {children}
          </div>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              background: '#1e293b',
              color: '#e2e8f0',
              fontSize: '14px',
            },
          }}
        />
      </body>
    </html>
  );
}
