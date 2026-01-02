'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const Header = () => {
  const pathname = usePathname();

  return (
    <header>
      <div className="inner">
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold text-[var(--text-primary)]">MarketMind</span>
        </Link>

        <nav>
          <Link
            href="/"
            className={cn('nav-link', {
              'is-active': pathname === '/',
            })}
          >
            Markets
          </Link>

          <Link
            href="/coins"
            className={cn('nav-link', {
              'is-active': pathname === '/coins',
            })}
          >
            Insights
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
