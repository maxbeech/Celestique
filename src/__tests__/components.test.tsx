import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: React.forwardRef(({ children, ...props }: any, ref: any) => <div ref={ref} {...props}>{children}</div>),
    p: React.forwardRef(({ children, ...props }: any, ref: any) => <p ref={ref} {...props}>{children}</p>),
    h1: React.forwardRef(({ children, ...props }: any, ref: any) => <h1 ref={ref} {...props}>{children}</h1>),
    h2: React.forwardRef(({ children, ...props }: any, ref: any) => <h2 ref={ref} {...props}>{children}</h2>),
    h3: React.forwardRef(({ children, ...props }: any, ref: any) => <h3 ref={ref} {...props}>{children}</h3>),
    span: React.forwardRef(({ children, ...props }: any, ref: any) => <span ref={ref} {...props}>{children}</span>),
    a: React.forwardRef(({ children, ...props }: any, ref: any) => <a ref={ref} {...props}>{children}</a>),
    button: React.forwardRef(({ children, ...props }: any, ref: any) => <button ref={ref} {...props}>{children}</button>),
    article: React.forwardRef(({ children, ...props }: any, ref: any) => <article ref={ref} {...props}>{children}</article>),
    nav: React.forwardRef(({ children, ...props }: any, ref: any) => <nav ref={ref} {...props}>{children}</nav>),
    form: React.forwardRef(({ children, ...props }: any, ref: any) => <form ref={ref} {...props}>{children}</form>),
    blockquote: React.forwardRef(({ children, ...props }: any, ref: any) => <blockquote ref={ref} {...props}>{children}</blockquote>),
    section: React.forwardRef(({ children, ...props }: any, ref: any) => <section ref={ref} {...props}>{children}</section>),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
  useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
  useTransform: () => 0,
}));

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
  notFound: jest.fn(),
}));

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

// Mock next/link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => <a href={href} {...props}>{children}</a>,
}));

// Mock react-intersection-observer
jest.mock('react-intersection-observer', () => ({
  useInView: () => [React.createRef(), true],
}));

// Mock @headlessui/react
jest.mock('@headlessui/react', () => ({
  Popover: ({ children }: any) => <div>{typeof children === 'function' ? children({ open: false }) : children}</div>,
  Transition: ({ children }: any) => <div>{children}</div>,
}));
Object.defineProperty(require('@headlessui/react').Popover, 'Button', {
  value: ({ children, ...props }: any) => <button {...props}>{children}</button>,
});
Object.defineProperty(require('@headlessui/react').Popover, 'Panel', {
  value: ({ children, ...props }: any) => <div {...props}>{children}</div>,
});

// Mock @heroicons/react
jest.mock('@heroicons/react/24/outline', () => ({
  ChevronDownIcon: () => <svg data-testid="chevron-icon" />,
}));

import BookNowFAB from '@/components/layout/BookNowFAB';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';

describe('BookNowFAB', () => {
  test('renders Book Now link with correct href', () => {
    Object.defineProperty(window, 'scrollY', { value: 500, writable: true });
    render(<BookNowFAB />);
    const link = screen.getByText('Book Now');
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', expect.stringContaining('momence.com'));
    expect(link.closest('a')).toHaveAttribute('target', '_blank');
  });
});

describe('Footer', () => {
  test('renders brand name', () => {
    render(<Footer />);
    expect(screen.getByText(/Celestique Method/i)).toBeInTheDocument();
  });

  test('renders sitemap link', () => {
    render(<Footer />);
    expect(screen.getByText('Sitemap')).toBeInTheDocument();
  });

  test('renders email link', () => {
    render(<Footer />);
    const emailLink = screen.getByText(/hello@celestiquemethod/i);
    expect(emailLink).toBeInTheDocument();
  });

  test('contains no old brand references', () => {
    const { container } = render(<Footer />);
    const text = container.textContent?.toLowerCase() || '';
    expect(text).not.toContain('alyssa');
    expect(text).not.toContain('griffith');
    expect(text).not.toContain('grafton');
  });
});

describe('PageHero', () => {
  test('renders title correctly', () => {
    render(<PageHero title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  test('renders eyebrow when provided', () => {
    render(<PageHero title="Test" eyebrow="Eyebrow Text" />);
    expect(screen.getByText('Eyebrow Text')).toBeInTheDocument();
  });

  test('renders subtitle when provided', () => {
    render(<PageHero title="Test" subtitle="Test subtitle content" />);
    expect(screen.getByText('Test subtitle content')).toBeInTheDocument();
  });

  test('renders titleItalic when provided', () => {
    render(<PageHero title="Main Title" titleItalic="Italic Part" />);
    expect(screen.getByText('Main Title')).toBeInTheDocument();
    expect(screen.getByText('Italic Part')).toBeInTheDocument();
  });

  test('renders breadcrumbs when provided', () => {
    render(
      <PageHero
        title="Test"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Treatments', href: '/treatments' },
        ]}
      />
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Treatments')).toBeInTheDocument();
  });
});

describe('FadeIn', () => {
  test('renders children', () => {
    render(<FadeIn><span data-testid="child">Hello</span></FadeIn>);
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  test('applies className', () => {
    const { container } = render(
      <FadeIn className="test-class"><span>Content</span></FadeIn>
    );
    expect(container.firstChild).toHaveClass('test-class');
  });
});
