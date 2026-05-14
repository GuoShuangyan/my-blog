import Link from "next/link";

interface HeaderProps {
  siteName: string;
  siteDescription: string;
}

export function Header({ siteName, siteDescription }: HeaderProps) {
  return (
    <header className="border-b border-brown/10 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group">
          <h1 className="text-xl font-bold text-brown group-hover:text-gold transition-colors">
            {siteName}
          </h1>
          <p className="text-sm text-brown-light">{siteDescription}</p>
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/" className="text-brown-light hover:text-brown transition-colors">
            首页
          </Link>
          <Link href="/about" className="text-brown-light hover:text-brown transition-colors">
            关于
          </Link>
        </nav>
      </div>
    </header>
  );
}
