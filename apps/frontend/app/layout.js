import './globals.css';
import { Nav } from '../components/Nav';

export const metadata = {
  title: 'MusicFactory AI',
  description: 'Internal automation tool for AI YouTube music production'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 md:grid-cols-[220px_1fr]">
          <Nav />
          <section>{children}</section>
        </main>
      </body>
    </html>
  );
}
