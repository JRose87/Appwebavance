'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gamepad2, Heart, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWishlist } from '@/context/wishlist-context';
import { Badge } from '@/components/ui/badge';
import Logo from '@/components/logo';

const navItems = [
  { href: '/', label: 'Catalog', icon: Gamepad2 },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/recommendations', label: 'For You', icon: Lightbulb },
];

export default function Header() {
  const pathname = usePathname();
  const { wishlist } = useWishlist();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Logo />
        <nav className="flex-1 ml-6 hidden md:flex">
          <ul className="flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 transition-colors hover:text-primary',
                    pathname === item.href ? 'text-primary font-semibold' : 'text-foreground/60'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.href === '/wishlist' && wishlist.length > 0 && (
                     <Badge variant="secondary" className="h-5 w-5 p-0 flex items-center justify-center bg-accent text-accent-foreground">{wishlist.length}</Badge>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
