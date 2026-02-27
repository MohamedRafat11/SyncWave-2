/**
 * SyncWave — Landing Page
 * -------------------------
 * Next.js App Router · TypeScript · Tailwind CSS
 *
 * Sections:
 *  1. Navigation Bar (sticky, responsive)
 *  2. Hero Section
 *  3. Featured Electronics (product grid)
 *  4. Community Highlights (social posts)
 *  5. Features / About (icon grid)
 *  6. Footer (links + newsletter)
 *
 * All placeholder data lives in typed arrays at the top of the file.
 * Each section is extracted into its own clearly-commented component
 * so teammates can lift them into separate files with zero friction.
 */

'use client';

import { useState, useEffect } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string; // placeholder for real <Image /> later
  badge?: string;
}

interface Post {
  id: number;
  avatar: string;
  username: string;
  handle: string;
  content: string;
  product: string;
  likes: number;
  time: string;
}

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDER DATA
// ─────────────────────────────────────────────────────────────────────────────

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'ProAudio X9 Headphones',
    category: 'Audio',
    price: 249.99,
    emoji: '🎧',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'KeyForge MX Keyboard',
    category: 'Peripherals',
    price: 179.99,
    emoji: '⌨️',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Nexus S7 Smartwatch',
    category: 'Wearables',
    price: 399.99,
    emoji: '⌚',
  },
  {
    id: 4,
    name: 'LumaShot 4K Webcam',
    category: 'Cameras',
    price: 129.99,
    emoji: '📷',
    badge: 'Sale',
  },
];

const POSTS: Post[] = [
  {
    id: 1,
    avatar: '👩‍💻',
    username: 'Aria Chen',
    handle: '@aria.dev',
    content:
      'Just unboxed the ProAudio X9 — the noise cancellation is absolutely insane. Perfect for deep work sessions. SyncWave made it ridiculously easy to find.',
    product: 'ProAudio X9',
    likes: 312,
    time: '2h ago',
  },
  {
    id: 2,
    avatar: '🧑‍🔧',
    username: 'Marcus Osei',
    handle: '@mkosi_builds',
    content:
      "KeyForge MX is hands down the best mechanical keyboard I've owned. Tactile feedback is chef's kiss. Community here helped me pick the right switches.",
    product: 'KeyForge MX',
    likes: 198,
    time: '5h ago',
  },
  {
    id: 3,
    avatar: '👩‍🎨',
    username: 'Sofia Reyes',
    handle: '@sofiaUX',
    content:
      "The Nexus S7 health tracking is on another level. Three weeks in and I'm still discovering features. SyncWave's community reviews convinced me to pull the trigger.",
    product: 'Nexus S7',
    likes: 445,
    time: '1d ago',
  },
];

const FEATURES: Feature[] = [
  {
    id: 1,
    icon: '⚡',
    title: 'Latest Tech',
    description:
      'Curated drops of cutting-edge electronics sourced from verified global suppliers — before they hit mainstream shelves.',
  },
  {
    id: 2,
    icon: '🌐',
    title: 'Active Community',
    description:
      'Real reviews from real enthusiasts. Share setups, ask questions, and discover hidden gems through genuine peer recommendations.',
  },
  {
    id: 3,
    icon: '🔒',
    title: 'Secure Checkout',
    description:
      'End-to-end encrypted transactions, PCI-DSS compliant payment processing, and transparent data policies you can actually read.',
  },
];

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Store', href: '/store' },
  { label: 'Social', href: '/social' },
  { label: 'Admin', href: '/admin' },
];

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. NAVIGATION ────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080c14]/90 backdrop-blur-xl border-b border-blue-500/10 shadow-[0_0_40px_rgba(59,130,246,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="text-blue-400 text-2xl font-black tracking-tighter leading-none group-hover:text-blue-300 transition-colors">
            SYNC
          </span>
          <span
            className="inline-block w-2 h-2 rounded-full bg-blue-400 group-hover:bg-blue-300 transition-colors"
            style={{ marginBottom: '1px' }}
          />
          <span className="text-slate-100 text-2xl font-black tracking-tighter leading-none group-hover:text-white transition-colors">
            WAVE
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors tracking-wide uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="/auth"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:scale-105"
          >
            Login / Register
          </a>
          {/* Hamburger */}
          <button
            className="md:hidden text-slate-300 hover:text-white transition-colors p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#080c14]/95 backdrop-blur-xl border-t border-slate-800 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-300 hover:text-white text-sm font-medium uppercase tracking-wide transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/auth"
            className="mt-2 text-center px-5 py-2.5 rounded-full bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition-all"
          >
            Login / Register
          </a>
        </div>
      </div>
    </header>
  );
}

// ── 2. HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background mesh / glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary blue glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[120px]" />
        {/* Accent cyan glow */}
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[100px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating badge */}
      <div className="relative mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-widest animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        Now in Open Beta
      </div>

      {/* Main headline */}
      <h1 className="relative max-w-4xl text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-slate-50 mb-6">
        Connect, Share, <br className="hidden sm:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
          and Upgrade
        </span>{' '}
        <br className="hidden sm:block" />
        Your Tech.
      </h1>

      {/* Sub-headline */}
      <p className="relative max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10 font-light">
        SyncWave fuses a curated electronics marketplace with a passionate tech
        community — discover gear, share experiences, and shop smarter.
      </p>

      {/* CTAs */}
      <div className="relative flex flex-col sm:flex-row gap-4 items-center">
        <a
          href="/store"
          className="group px-8 py-3.5 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm tracking-wide transition-all duration-200 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.7)] hover:scale-105 flex items-center gap-2"
        >
          Shop Electronics
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
        <a
          href="/social"
          className="px-8 py-3.5 rounded-full border border-slate-600 hover:border-blue-500/60 text-slate-300 hover:text-slate-100 font-semibold text-sm tracking-wide transition-all duration-200 hover:bg-blue-500/5"
        >
          Join the Community
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

// ── 3. FEATURED ELECTRONICS ──────────────────────────────────────────────────
function FeaturedProducts() {
  const [cartItems, setCartItems] = useState<number[]>([]);

  const handleAddToCart = (id: number) => {
    setCartItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section className="relative py-28 px-6">
      {/* Section label */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
              — Store Preview
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-50 tracking-tight leading-tight">
              Featured
              <br />
              <span className="text-slate-400 font-light">Electronics</span>
            </h2>
          </div>
          <a
            href="/store"
            className="text-sm text-slate-400 hover:text-blue-400 transition-colors underline underline-offset-4 self-start sm:self-auto"
          >
            View all products →
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-blue-500/40 hover:bg-slate-900/80 transition-all duration-300 overflow-hidden hover:shadow-[0_0_40px_rgba(59,130,246,0.08)]"
            >
              {/* Badge */}
              {product.badge && (
                <span
                  className={`absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${
                    product.badge === 'Sale'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : product.badge === 'New'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}
                >
                  {product.badge}
                </span>
              )}

              {/* Placeholder image area */}
              <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-7xl overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-600/10 to-cyan-600/10" />
                <span className="relative z-10 group-hover:scale-110 transition-transform duration-500 select-none">
                  {product.emoji}
                </span>
                {/*
                 * TODO: Replace emoji with Next.js <Image> component:
                 * <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                 */}
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1 p-5 gap-3">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                  {product.category}
                </p>
                <h3 className="text-slate-100 font-semibold text-sm leading-snug line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-800">
                  <span className="text-blue-400 font-black text-lg">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200 ${
                      cartItems.includes(product.id)
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500 hover:text-white'
                    }`}
                  >
                    {cartItems.includes(product.id) ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 4. COMMUNITY HIGHLIGHTS ──────────────────────────────────────────────────
function CommunityHighlights() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-600/6 rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="mb-12">
          <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
            — Community
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-50 tracking-tight leading-tight">
            What People
            <br />
            <span className="text-slate-400 font-light">Are Saying</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTS.map((post) => (
            <div
              key={post.id}
              className="group flex flex-col p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60 transition-all duration-300"
            >
              {/* User info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl select-none">
                  {post.avatar}
                </div>
                <div>
                  <p className="text-slate-100 font-semibold text-sm leading-tight">
                    {post.username}
                  </p>
                  <p className="text-slate-500 text-xs">{post.handle}</p>
                </div>
                <span className="ml-auto text-slate-600 text-xs">
                  {post.time}
                </span>
              </div>

              {/* Content */}
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">
                &ldquo;{post.content}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="text-xs text-blue-400/80 font-medium bg-blue-500/10 px-2.5 py-1 rounded-full">
                  #{post.product.replace(/\s/g, '')}
                </span>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs group/like cursor-pointer hover:text-rose-400 transition-colors">
                  <svg
                    className="w-3.5 h-3.5 group-hover/like:scale-125 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  {post.likes}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="/social"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors font-medium underline underline-offset-4"
          >
            Browse the full community feed →
          </a>
        </div>
      </div>
    </section>
  );
}

// ── 5. FEATURES / ABOUT ──────────────────────────────────────────────────────
function Features() {
  return (
    <section className="relative py-28 px-6">
      {/* Top rule with glow */}
      <div className="max-w-7xl mx-auto">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent mb-20" />

        <div className="text-center mb-16">
          <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
            — Why SyncWave
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-50 tracking-tight">
            Built for Tech Enthusiasts
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto text-sm leading-relaxed">
            Everything you need to discover, discuss, and purchase the tech that
            matters — all in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="group flex flex-col items-start p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-blue-500/30 hover:bg-slate-900/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.06)]"
            >
              {/* Icon container */}
              <div className="mb-6 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-2xl group-hover:bg-blue-500/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-slate-100 font-bold text-lg mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stat bar */}
        <div className="mt-20 grid grid-cols-3 gap-px bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-800">
          {[
            { value: '12K+', label: 'Products Listed' },
            { value: '85K+', label: 'Community Members' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-10 px-4 bg-slate-900/60 text-center"
            >
              <span className="text-3xl sm:text-4xl font-black text-blue-400 tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-widest mt-2 font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 6. FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative border-t border-slate-800 bg-[#060a11]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <span className="text-blue-400 text-xl font-black tracking-tighter">
                SYNC
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-slate-100 text-xl font-black tracking-tighter">
                WAVE
              </span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed">
              The platform where tech community meets curated commerce.
              Discover. Connect. Upgrade.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-slate-300 text-xs font-bold uppercase tracking-widest mb-5">
              Platform
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Store', href: '/store' },
                { label: 'Social Feed', href: '/social' },
                { label: 'Admin Dashboard', href: '/admin' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-slate-200 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-slate-300 text-xs font-bold uppercase tracking-widest mb-5">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-slate-200 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-slate-300 text-xs font-bold uppercase tracking-widest mb-5">
              Stay Updated
            </h4>
            <p className="text-slate-500 text-sm mb-4 leading-relaxed">
              Get the latest drops, community highlights, and exclusive deals
              delivered to your inbox.
            </p>
            {subscribed ? (
              <p className="text-emerald-400 text-sm font-medium flex items-center gap-2">
                <span>✓</span> You&apos;re subscribed!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-slate-200 placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/60 focus:bg-slate-800 transition-all"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} SyncWave, Inc. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built with Next.js · Tailwind CSS · TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function SyncWaveLandingPage() {
  return (
    /*
     * Global wrapper:
     *  - bg-[#080c14]: Very deep navy — distinct from black, establishes the tech-dark mood
     *  - font-[family-name:--font-sans]: Swap for your chosen Next.js font variable
     *  - Antialiased for crisp text rendering
     *
     * To add Google Fonts in Next.js App Router:
     *   In layout.tsx → import { Syne } from 'next/font/google'
     *   const syne = Syne({ subsets: ['latin'], variable: '--font-sans' })
     *   Add syne.variable to <body className>
     */
    <div className="bg-[#080c14] text-slate-100 antialiased min-h-screen">
      <style>{`
         @keyframes fade-in {
           from { opacity: 0; transform: translateY(12px); }
           to   { opacity: 1; transform: translateY(0); }
         }
         .animate-fade-in { animation: fade-in 0.8s ease-out both; }
       `}</style>

      <Navbar />

      <main>
        <Hero />
        <FeaturedProducts />
        <CommunityHighlights />
        <Features />
      </main>

      <Footer />
    </div>
  );
}
