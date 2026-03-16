import Link from 'next/link';

const links = [
  ['/', 'Dashboard'],
  ['/projects', 'Projects'],
  ['/prompt-generator', 'Prompt Generator'],
  ['/music-generator', 'Music Generator'],
  ['/video-renderer', 'Video Renderer'],
  ['/video-library', 'Video Library']
];

export function Nav() {
  return (
    <nav className="card sticky top-6 h-fit space-y-2">
      <h1 className="text-lg font-bold text-brand">MusicFactory AI</h1>
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="block rounded-md px-2 py-1 text-sm hover:bg-slate-800">
          {label}
        </Link>
      ))}
    </nav>
  );
}
