import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image src="/govolo-logo.svg" alt="GoVolo Tours" width={180} height={50} priority />
        </Link>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/destinations">Destinations</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin/login">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
