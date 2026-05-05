'use client';

import {
  GalleryVerticalEnd,
  Home,
  type LucideIcon,
  PencilLine,
  UserRound,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { GitHubIcon, XIcon } from '@/components/icons';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';

const MotionLink = motion.create(Link);

const navItems: Array<{
  href: string;
  icon: LucideIcon;
  label: string;
  ariaLabel: string;
}> = [
  { href: '/', icon: Home, label: 'Home', ariaLabel: 'Home' },
  {
    href: '/projects',
    icon: GalleryVerticalEnd,
    label: 'Projects',
    ariaLabel: 'Projects',
  },
  { href: '/about', icon: UserRound, label: 'Profile', ariaLabel: 'Profile' },
  {
    href: '/articles',
    icon: PencilLine,
    label: 'Articles',
    ariaLabel: 'Articles',
  },
];

const liquidSpring = { type: 'spring', stiffness: 280, damping: 26, mass: 0.9 } as const;
const tapSpring = { type: 'spring', stiffness: 400, damping: 20 } as const;

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        backdropFilter: 'blur(20px) saturate(160%)',
        background:
          'color-mix(in oklch, var(--background) 70%, transparent)',
        borderBottom:
          '1px solid color-mix(in oklch, var(--foreground) 6%, transparent)',
        maskImage:
          'linear-gradient(to bottom, black 60%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, black 60%, transparent 100%)',
      }}
    >
      <nav className="container mt-5 flex items-center justify-between gap-4 pb-4 md:mt-8 md:pb-5">
        {/* Left — nav items */}
        <div className="glass-pill flex items-center gap-1 rounded-full p-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <MotionLink
                key={item.href}
                href={item.href}
                aria-label={item.ariaLabel}
                className="relative flex items-center rounded-full px-3 py-2 outline-none"
                whileTap={{ scale: 0.93 }}
                transition={tapSpring}
              >
                {/* Liquid blob — slides between items */}
                {isActive && (
                  <motion.span
                    layoutId="liquid-blob"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        'color-mix(in oklch, var(--foreground) 9%, transparent)',
                      boxShadow:
                        'inset 0 1px 0 color-mix(in oklch, var(--foreground) 12%, transparent), inset 0 -1px 0 color-mix(in oklch, var(--foreground) 6%, transparent)',
                    }}
                    transition={liquidSpring}
                  />
                )}

                {/* Icon */}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="size-4 shrink-0" />

                  {/* Label expands on active */}
                  <motion.span
                    animate={{
                      maxWidth: isActive ? 72 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={liquidSpring}
                    className="overflow-hidden text-sm leading-none font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                </span>
              </MotionLink>
            );
          })}
        </div>

        {/* Right — social links */}
        <div className="glass-pill flex items-center gap-1 rounded-full p-1.5">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="xs:flex hidden rounded-full px-2.5"
            tooltip="Follow on X"
            asChild
          >
            <MotionLink
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              whileTap={{ scale: 0.92 }}
              transition={tapSpring}
            >
              <XIcon className="size-4.5" />
            </MotionLink>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full px-2.5"
            tooltip="Star on GitHub"
            asChild
          >
            <MotionLink
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileTap={{ scale: 0.92 }}
              transition={tapSpring}
            >
              <GitHubIcon className="size-5" />
              <span className="text-sm leading-none">11.2k</span>
            </MotionLink>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
