import './globals.css';

export const metadata = {
  title: '3D Portfolio',
  description: 'A 3D Portfolio built with Next.js and Three.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
