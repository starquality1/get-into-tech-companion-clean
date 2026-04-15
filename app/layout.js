import './globals.css';

export const metadata = {
  title: 'Esther Speaks: Get Into Tech Companion',
  description: 'A step-by-step career system for people breaking into tech.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
