'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logo from '../assets/reppa.png';

const navItems = [
  { href: '/', label: 'Contract Risk' },
  { href: '/position-size', label: 'Position Size %' },
  { href: '/fixed-risk', label: 'Position Size $' },
  { href: '/pip-value', label: 'Pip Value' }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">
          <Image src={logo} alt="Beriix logo" fill sizes="44px" className="brand-image" />
        </span>
        <div>
          <p className="brand-title">Beriix Tools</p>
          <p className="brand-sub">Tools don’t win discipline does.</p>
        </div>
      </div>
      <nav className="nav">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-note">
        Adjust price per point to match your instrument.
      </div>
    </aside>
  );
}
