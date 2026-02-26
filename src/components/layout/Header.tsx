'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Popover, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { mainNavigation, siteConfig, NavItem } from '@/lib/navigation';

const NAV_LINK_CLASS = 'uppercase text-xs tracking-[0.2em] font-sans font-medium';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const textColor = isScrolled ? 'text-charcoal' : 'text-warm-white';
  const hoverColor = isScrolled ? 'hover:text-gold' : 'hover:text-gold';
  const logoSrc = isScrolled
    ? '/media/logos/logo-dark_brown_bg.jpg'
    : '/media/logos/logo-light_brown_bg.jpg';

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-20' : 'h-24 lg:h-28'}`}>
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src={logoSrc}
              alt={siteConfig.name}
              width={200}
              height={80}
              className={`w-auto rounded-sm transition-all duration-500 ${isScrolled ? 'h-10' : 'h-16 lg:h-20'}`}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {mainNavigation.map((item) =>
              item.children?.length ? (
                <DesktopDropdown
                  key={item.name}
                  item={item}
                  isActive={isActive}
                  textColor={textColor}
                  hoverColor={hoverColor}
                  pathname={pathname}
                />
              ) : (
                <NavLink
                  key={item.name}
                  href={item.href}
                  active={isActive(item.href)}
                  className={`${textColor} ${hoverColor}`}
                >
                  {item.name}
                </NavLink>
              )
            )}
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2.5 bg-gold text-warm-white text-xs uppercase tracking-[0.2em] font-sans font-medium rounded-sm hover:bg-gold/90 transition-colors duration-300"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className={`lg:hidden p-2 ${textColor}`}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-charcoal/40" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-pearl shadow-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex items-center justify-between p-6 border-b border-sand/30">
                <span className="font-serif text-charcoal text-lg">{siteConfig.name}</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-charcoal" aria-label="Close menu">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="px-6 py-8 overflow-y-auto h-[calc(100%-81px)] flex flex-col gap-1">
                {mainNavigation.map((item) => (
                  <Fragment key={item.name}>
                    {item.children?.length ? (
                      <div className="mt-4">
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`${NAV_LINK_CLASS} text-charcoal/60 block pb-2`}
                        >
                          {item.name}
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`block py-2 pl-4 font-sans text-sm ${
                              isActive(child.href) ? 'text-gold' : 'text-charcoal hover:text-gold'
                            } transition-colors`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`${NAV_LINK_CLASS} block py-3 ${
                          isActive(item.href) ? 'text-gold' : 'text-charcoal hover:text-gold'
                        } transition-colors`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </Fragment>
                ))}
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block text-center px-5 py-3 bg-gold text-warm-white text-xs uppercase tracking-[0.2em] font-sans font-medium rounded-sm"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

/* Reusable nav link with active dot */
function NavLink({ href, active, className, children }: {
  href: string; active: boolean; className: string; children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`relative ${NAV_LINK_CLASS} ${className} transition-colors duration-300 pb-1`}>
      {children}
      {active && (
        <motion.span
          layoutId="nav-dot"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </Link>
  );
}

/* Desktop dropdown using Headless UI Popover */
function DesktopDropdown({ item, isActive: checkActive, textColor, hoverColor, pathname }: {
  item: NavItem; isActive: (href: string) => boolean; textColor: string; hoverColor: string; pathname: string;
}) {
  const active = checkActive(item.href);
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button
            className={`relative ${NAV_LINK_CLASS} ${textColor} ${hoverColor} inline-flex items-center gap-1 transition-colors duration-300 pb-1 focus:outline-none`}
          >
            {item.name}
            <ChevronDownIcon className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            {active && (
              <motion.span
                layoutId="nav-dot"
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-2"
          >
            <Popover.Panel className="absolute left-1/2 -translate-x-1/2 mt-4 w-64 z-10">
              <div className="glass rounded-md shadow-lg overflow-hidden p-2">
                {item.children?.map((child) => (
                  <Link
                    key={child.name}
                    href={child.href}
                    className={`block px-4 py-3 rounded-sm text-sm font-sans transition-colors duration-200 ${
                      pathname === child.href
                        ? 'text-gold bg-gold/10'
                        : 'text-charcoal hover:text-gold hover:bg-gold/5'
                    }`}
                  >
                    <span className="font-medium">{child.name}</span>
                    {child.description && (
                      <span className="block text-xs text-charcoal/50 mt-0.5">{child.description}</span>
                    )}
                  </Link>
                ))}
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}

export default Header;
