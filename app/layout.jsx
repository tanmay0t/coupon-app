import './globals.css';

export const metadata = {
  title: 'MIO | Mini India Origin',
  description: 'Ultra-immersive cyber-ethnic fashion experience by MIO.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-space bg-black text-pearl antialiased">{children}</body>
    </html>
  );
}
