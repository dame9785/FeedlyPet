'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Plus, PawPrint, Utensils, Menu, X } from 'lucide-react';

const navLinks = [
  {
    label: 'Nytt djur',
    href: '/pets/new',
    icon: Plus,
  },
  {
    label: 'Mina husdjur',
    href: '/pets',
    icon: PawPrint,
  },
  {
    label: 'Matning',
    href: '/feeding',
    icon: Utensils,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-border bg-surface sticky top-0 z-50 w-full border-b">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-3" aria-label="FeedlyPet startsida">
          <div className="bg-primary text-background flex size-10 items-center justify-center rounded-xl">
            <PawPrint size={22} strokeWidth={2.5} />
          </div>

          <span className="text-text-primary text-xl font-bold tracking-tight">
            Feedly<span className="text-primary">Pet</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${active ? 'bg-surface-elevated text-primary' : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'} `}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="text-text-secondary hover:bg-surface-elevated hover:text-text-primary flex size-10 items-center justify-center rounded-lg transition-colors md:hidden"
          aria-label={mobileMenuOpen ? 'Stäng meny' : 'Öppna meny'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="border-border bg-surface border-t px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map(({ label, href, icon: Icon }) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${active ? 'bg-surface-elevated text-primary' : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'} `}
                >
                  <Icon size={19} />
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
