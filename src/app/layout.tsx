import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PantryPanic 🥦🪦 | The Leftover Graveyard Anti-Waste Rescue App',
  description:
    'Input the 3 dying ingredients sitting in your fridge crisper drawer and get a 10-minute rescue recipe before they turn into a biohazard green puddle.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🥦</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-graveyard-950 text-slate-100 antialiased selection:bg-slime-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
