
import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Kanban Task Board' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800 antialiased min-h-screen">
        <header className="p-4 bg-white shadow-sm">
          <h1 className="text-xl font-semibold">Kanban Task Board</h1>
        </header>
        <div className="max-w-6xl mx-auto">{children}</div>
      </body>
    </html>
  );
}
