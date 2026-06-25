'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search, MapPin, ChevronDown, ChevronRight, ChevronLeft,
  ShoppingCart, Menu, X, User,
} from 'lucide-react';
import { useLocation } from '@/contexts/LocationContext';
import { useAuth } from '@/contexts/AuthContext';
import LocationModal from '@/components/LocationModal/LocationModal';
import { useCartStore } from '@/store/cartStore';

// ─── Nav Links ────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'MX Player', href: '/mx-player' },
  { label: 'Sell', href: '/sell' },
  { label: 'Bestsellers', href: '/bestsellers' },
  { label: "Today's Deals", href: '/deals' },
  { label: 'Buy Again', href: '/buyagain' },
  { label: 'Mobiles', href: '/mobiles' },
  { label: 'Prime', href: '/prime' },
  { label: 'New Releases', href: '/new-releases' },
  { label: 'Customer Service', href: '/customer-service' },
  { label: 'Amazon Pay', href: '/amazon-pay' },
  { label: 'Electronics', href: '/electronics' },
  { label: 'Home & Kitchen', href: '/home-kitchen' },
  { label: 'Fashion', href: '/fashion' },
  { label: 'Computers', href: '/computers' },
  { label: 'Toys & Games', href: '/toys-games' },
  { label: 'Car & Motorbike', href: '/car-motorbike' },
];

// ─── Language Dropdown ────────────────────────────────────────────────────────
const LANGUAGES = [
  { code: 'EN', label: 'English - EN' },
  { code: 'HI', label: 'हिन्दी - HI' },
  { code: 'TA', label: 'தமிழ் - TA' },
  { code: 'TE', label: 'తెలుగు - TE' },
  { code: 'KN', label: 'ಕನ್ನಡ - KN' },
  { code: 'ML', label: 'മലയാളം - ML' },
  { code: 'BN', label: 'বাংলা - BN' },
  { code: 'MR', label: 'मराठी - MR' },
];

function LangDropdown({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState('EN');
  return (
    <div
      onMouseLeave={onClose}
      className="absolute right-0 top-full z-50 mt-1 w-56 rounded border border-stone-200 bg-white shadow-lg"
    >
      <div className="px-4 py-3">
        <p className="mb-2 text-sm font-semibold text-stone-900">Change Language</p>
        <div className="space-y-2">
          {LANGUAGES.map(lang => (
            <label key={lang.code} className="flex cursor-pointer items-center gap-2 text-sm text-stone-800">
              <input
                type="radio"
                name="lang"
                checked={selected === lang.code}
                onChange={() => setSelected(lang.code)}
                className="accent-[#e77600]"
              />
              {lang.label}
            </label>
          ))}
        </div>
        <hr className="my-3 border-stone-200" />
        <div className="flex items-center gap-2 text-xs text-stone-700">
          <span>🇮🇳</span>
          <span>You are shopping on Amazon.in</span>
        </div>
        <a href="#" className="mt-1 block text-xs text-[#007185] hover:underline">Change country/region</a>
      </div>
    </div>
  );
}

// ─── Account Dropdown ─────────────────────────────────────────────────────────
const YOUR_LISTS = [
  'Create a Wish List',
  'Wish from Any Website',
  'Baby Wishlist',
  'Discover Your Style',
  'Explore Showroom',
];

const YOUR_ACCOUNT = [
  'Your Account',
  'Your Orders',
  'Your Wish List',
  'Keep shopping for',
  'Your Recommendations',
  'Returns',
  'Recalls and Product Safety Alerts',
  'Your Prime Membership',
  'Your Prime Video',
  'Content Library',
  'Devices',
  'Your Music Library',
  'Register for a free Business Account',
];

function AccountDropdown({
  loggedIn, onSignIn, onSignOut, onSwitchAccounts, onManageProfiles,
}: {
  loggedIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onSwitchAccounts?: () => void;
  onManageProfiles?: () => void;
}) {
  return (
    <div className="absolute right-0 top-full z-[10000] mt-2 w-[500px] rounded-md border border-stone-200 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
      <div className="absolute -top-2 right-12 h-4 w-24" />
      <div className="absolute -top-[7px] right-[54px] h-3.5 w-3.5 rotate-45 border-l border-t border-stone-200 bg-white" />
      
      {/* Profile Selection Section - Always show for logged in users */}
      {loggedIn && (
        <div className="mx-6 mt-3 flex items-center justify-between rounded-md bg-[#eef6f6] px-5 py-3">
          <span className="text-[13px] text-stone-800 font-medium">Who is shopping? Select a profile.</span>
          <button type="button" onClick={onManageProfiles} className="flex items-center gap-0.5 text-[13px] font-medium text-[#007185] hover:text-[#c7511f] hover:underline">
            Manage Profiles <ChevronRight size={16} />
          </button>
        </div>
      )}
      
      <div className="px-6 py-5">
        {!loggedIn && (
          <>
            <button onClick={onSignIn} className="w-full rounded-sm bg-[#febd69] hover:bg-[#f3a847] transition-colors py-2 text-[13px] font-semibold text-stone-900 mb-2">
              Sign in
            </button>
            <p className="text-center text-[12px] text-stone-600 mb-4">
              New customer?{' '}
              <a href="#" onClick={e => { e.preventDefault(); onSignIn(); }} className="text-[#007185] hover:underline hover:text-[#c7511f]">Start here.</a>
            </p>
            <hr className="border-stone-200 mb-4" />
          </>
        )}
        <div className="grid grid-cols-[1fr_1.08fr] gap-x-9 gap-y-3">
          <div>
            <p className="text-[13px] font-bold text-stone-900 mb-3">Your Lists</p>
            <ul className="space-y-2">
              {YOUR_LISTS.map(item => (
                <li key={item}><a href="#" className="text-[13px] text-[#007185] hover:text-[#c7511f] hover:underline">{item}</a></li>
              ))}
            </ul>
          </div>
          <div className="border-l border-stone-200 pl-8">
            <p className="text-[13px] font-bold text-stone-900 mb-3">Your Account</p>
            {loggedIn && (
              <ul className="space-y-2 mb-4">
                <li><button type="button" onClick={onSwitchAccounts} className="text-[13px] text-[#007185] hover:text-[#c7511f] hover:underline">Switch Accounts</button></li>
                <li><button type="button" onClick={onSignOut} className="text-[13px] text-[#007185] hover:text-[#c7511f] hover:underline">Sign Out</button></li>
              </ul>
            )}
            <ul className="space-y-2">
              {YOUR_ACCOUNT.map(item => (
                <li key={item}><a href="#" className="text-[13px] text-[#007185] hover:text-[#c7511f] hover:underline">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── All Menu Sidebar Data ────────────────────────────────────────────────────
type MenuItem = { label: string; href?: string; children?: MenuItem[] };
type MenuSection = { heading?: string; items: MenuItem[]; showSeeAll?: boolean };

const MENU_SECTIONS: MenuSection[] = [
  {
    heading: 'Trending',
    items: [
      { label: 'Bestsellers', href: '/bestsellers' },
      { label: 'New Releases', href: '/new-releases' },
      { label: 'Movers and Shakers', href: '/movers-shakers' },
    ],
  },
  {
    heading: 'Digital Content and Devices',
    items: [
      { label: 'Echo & Alexa', children: [{ label: 'Echo Dot', href: '/echo-dot' }, { label: 'Echo Show', href: '/echo-show' }, { label: 'Alexa Skills', href: '/alexa-skills' }] },
      { label: 'Fire TV', children: [{ label: 'Fire TV Stick', href: '/fire-tv-stick' }, { label: 'Fire TV Cube', href: '/fire-tv-cube' }] },
      { label: 'Kindle E-Readers & eBooks', children: [{ label: 'Kindle Paperwhite', href: '/kindle-paperwhite' }, { label: 'Kindle Unlimited', href: '/kindle-unlimited' }] },
      { label: 'Audible Audiobooks', href: '/audible' },
      { label: 'Amazon Prime Video', children: [{ label: 'Prime Video', href: '/prime-video' }, { label: 'Channels', href: '/channels' }] },
      { label: 'Amazon Music', href: '/music' },
    ],
    showSeeAll: true,
  },
  {
    heading: 'Shop by Category',
    items: [
      { label: 'Mobiles, Computers', children: [{ label: 'Mobiles', href: '/mobiles' }, { label: 'Laptops', href: '/laptops' }, { label: 'Tablets', href: '/tablets' }] },
      { label: 'TV, Appliances, Electronics', children: [{ label: 'Televisions', href: '/televisions' }, { label: 'Washing Machines', href: '/washing-machines' }, { label: 'Refrigerators', href: '/refrigerators' }, { label: 'Air Conditioners', href: '/ac' }] },
      { label: "Men's Fashion", children: [{ label: 'Clothing', href: '/mens-clothing' }, { label: 'Footwear', href: '/mens-footwear' }, { label: 'Watches', href: '/mens-watches' }] },
      { label: "Women's Fashion", children: [{ label: 'Clothing', href: '/womens-clothing' }, { label: 'Footwear', href: '/womens-footwear' }, { label: 'Jewellery', href: '/jewellery' }] },
      { label: "Kids' Fashion", children: [{ label: "Boys' Clothing", href: '/boys-clothing' }, { label: "Girls' Clothing", href: '/girls-clothing' }] },
      { label: 'Home, Kitchen, Pets', children: [{ label: 'Home Décor', href: '/home-decor' }, { label: 'Kitchen', href: '/kitchen' }, { label: 'Pet Supplies', href: '/pet-supplies' }] },
      { label: 'Sports, Fitness, Outdoors', children: [{ label: 'Exercise & Fitness', href: '/fitness' }, { label: 'Outdoor Recreation', href: '/outdoor' }] },
      { label: 'Books', children: [{ label: 'Fiction', href: '/fiction' }, { label: 'Non-Fiction', href: '/non-fiction' }, { label: "Children's Books", href: '/childrens-books' }] },
      { label: 'Toys & Games', href: '/toys-games' },
      { label: 'Beauty, Health, Grocery', href: '/beauty-health' },
      { label: 'Car & Motorbike', href: '/car-motorbike' },
      { label: 'Industrial & Scientific', href: '/industrial' },
    ],
    showSeeAll: true,
  },
  {
    heading: 'Programs & Features',
    items: [
      { label: 'Gift Cards & Mobile Recharges', children: [{ label: 'Gift Cards', href: '/gift-cards' }, { label: 'Mobile Recharges', href: '/recharges' }] },
      { label: 'Amazon Launchpad', href: '/launchpad' },
      { label: 'Amazon Business', href: '/business' },
      { label: 'Handloom and Handicrafts', href: '/handloom' },
      { label: 'Subscribe & Save', href: '/subscribe-save' },
    ],
    showSeeAll: true,
  },
  {
    heading: 'Help & Settings',
    items: [
      { label: 'Your Account', href: '/account' },
      { label: 'Customer Service', href: '/customer-service' },
      { label: 'Sign in', href: '/ap/signin' },
    ],
  },
];

// ─── Sub Panel ────────────────────────────────────────────────────────────────
function SubPanel({ item, onClose, onBack }: { item: MenuItem; onClose: () => void; onBack: () => void }) {
  const router = useRouter();
  return (
    <div className="absolute inset-0 bg-white z-10 overflow-y-auto">
      <div className="bg-[#232f3e] text-white px-4 py-3 flex items-center gap-3 sticky top-0">
        <button type="button" onClick={onBack} className="hover:opacity-80">
          <ChevronLeft size={22} />
        </button>
        <span className="text-[15px] font-bold">{item.label}</span>
      </div>
      <ul>
        {(item.children ?? []).map(child => (
          <li key={child.label}>
            <button
              type="button"
              onClick={() => { if (child.href) { router.push(child.href); onClose(); } }}
              className="w-full flex items-center justify-between px-5 py-3 text-[14px] text-stone-800 hover:bg-stone-100 border-b border-stone-100 text-left"
            >
              {child.label}
              {child.children && <ChevronRight size={16} className="text-stone-400" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── All Menu Sidebar ─────────────────────────────────────────────────────────
function AllMenuSidebar({ open, onClose, userName }: { open: boolean; onClose: () => void; userName?: string | null }) {
  const router = useRouter();
  const [activeSubItem, setActiveSubItem] = useState<MenuItem | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (activeSubItem) setActiveSubItem(null); else onClose(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose, activeSubItem]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => { if (!open) setActiveSubItem(null); }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[1000] bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden="true"
      />
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed left-0 top-0 z-[1001] h-full w-[340px] max-w-[90vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-[#232f3e] text-white px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <User size={20} />
            <span className="text-[15px] font-bold">{userName ? `Hello, ${userName}` : 'Hello, sign in'}</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close menu" className="hover:opacity-80 p-1">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="relative flex-1 overflow-y-auto">
          {activeSubItem && (
            <SubPanel
              item={activeSubItem}
              onClose={() => { setActiveSubItem(null); onClose(); }}
              onBack={() => setActiveSubItem(null)}
            />
          )}
          {MENU_SECTIONS.map((section, si) => (
            <div key={si}>
              {section.heading && (
                <h3 className={`px-5 pt-5 pb-2 text-[15px] font-bold text-stone-900 ${si !== 0 ? 'border-t border-stone-200' : ''}`}>
                  {section.heading}
                </h3>
              )}
              <ul>
                {section.items.map(item => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.children?.length) { setActiveSubItem(item); }
                        else if (item.href) { router.push(item.href); onClose(); }
                      }}
                      className="w-full flex items-center justify-between px-5 py-2.5 text-[14px] text-stone-800 hover:bg-stone-100 text-left"
                    >
                      {item.label}
                      {item.children?.length ? <ChevronRight size={16} className="text-stone-400 shrink-0" /> : null}
                    </button>
                  </li>
                ))}
              </ul>
              {section.showSeeAll && (
                <button className="flex items-center gap-1 px-5 py-2.5 text-[14px] text-stone-700 hover:bg-stone-100 w-full border-t border-stone-100">
                  See all <ChevronRight size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const { items, fetchCart, getCartCount } = useCartStore();
  const cartCount = getCartCount();
  const [showLang, setShowLang] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [showAllMenu, setShowAllMenu] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const { location, openModal } = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user, fetchCart]);

  const handleSignIn = () => { setShowAccount(false); router.push('/ap/signin'); };
  const handleSignOut = async () => { setShowAccount(false); await logout(); router.refresh(); };
  const handleSwitchAccounts = () => { setShowAccount(false); router.push('/ap/signin?openid.pape.max_auth_age=0'); };
  const handleManageProfiles = () => { setShowAccount(false); router.push('/account/profiles'); };

  return (
    <>
      <header className="sticky top-0 z-[9999] w-full overflow-visible font-sans text-sm">
        {/* ── Row 1 ── */}
        <div className="flex h-[60px] items-center gap-0 bg-[#131921] px-2 text-white">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 flex-col items-center rounded border border-transparent px-2 py-1 hover:border-white mr-1">
            <div className="flex items-baseline">
              <span className="text-[22px] font-bold leading-none tracking-tight text-white">amazon</span>
              <span className="text-[11px] font-normal text-[#ccc] leading-none">.in</span>
            </div>
            <svg width="54" height="9" viewBox="0 0 58 10" className="-mt-0.5">
              <path d="M2 2 C 18 12, 40 12, 56 2" fill="none" stroke="#f90" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M52 0 L57 2 L53 6" fill="#f90" />
            </svg>
          </Link>

          {/* Deliver to */}
          <button
            type="button"
            onClick={openModal}
            className="hidden md:flex flex-col items-start rounded border border-transparent px-2 py-1 hover:border-white mr-1 shrink-0 text-left"
          >
            <span className="flex items-start gap-1">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span className="leading-tight">
                <span className="block text-[11px] text-[#ccc]">Delivering to</span>
                <span className="block text-[13px] font-bold leading-tight">{location.label}</span>
              </span>
            </span>
            <span className="ml-5 text-[11px] font-bold underline">Update location</span>
          </button>

          {/* Search bar */}
          <div className="flex h-[40px] flex-1 overflow-hidden rounded">
            <select className="w-[58px] shrink-0 bg-[#f3f3f3] px-1 text-[12px] text-[#555] outline-none border-r border-[#cdcdcd] cursor-pointer">
              <option>All</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home &amp; Kitchen</option>
              <option>Books</option>
              <option>Mobiles</option>
            </select>
            <input
              type="text"
              placeholder="Search Amazon.in"
              className="w-full min-w-0 px-3 text-[14px] text-black outline-none bg-white"
            />
            <button type="button" aria-label="Search" className="flex w-[45px] shrink-0 items-center justify-center bg-[#febd69] hover:bg-[#f3a847] transition-colors">
              <Search size={20} className="text-[#333]" />
            </button>
          </div>

          {/* Language */}
          <div ref={langRef} className="relative hidden lg:block shrink-0 ml-1">
            <button type="button" onClick={() => setShowLang(v => !v)} className="flex items-center gap-0.5 rounded border border-transparent px-2 py-1 hover:border-white">
              <span className="text-[13px]">🇮🇳</span>
              <span className="text-[13px] font-bold ml-0.5">EN</span>
              <ChevronDown size={12} />
            </button>
            {showLang && <LangDropdown onClose={() => setShowLang(false)} />}
          </div>

          {/* Account */}
          <div
             className="relative hidden md:block shrink-0 ml-1 overflow-visible"
            onMouseEnter={() => setShowAccount(true)}
            onMouseLeave={() => setShowAccount(false)}
          >
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  setShowAccount(false);
                  router.push('/ap/signin');
                } else {
                  router.push('/account');
                }
              }}
              className={`flex flex-col rounded border px-2 py-1 leading-tight shrink-0 text-left transition-colors ${showAccount ? 'border-white' : 'border-transparent'}`}
            >
              <span className="text-[11px] text-[#ccc]">{user ? `Hello, ${user.name || 'there'}` : 'Hello, sign in'}</span>
              <span className="flex items-center gap-0.5 text-[13px] font-bold">Account &amp; Lists <ChevronDown size={12} /></span>
            </button>
            {showAccount && (
              <AccountDropdown
                loggedIn={!!user}
                onSignIn={handleSignIn}
                onSignOut={handleSignOut}
                onSwitchAccounts={handleSwitchAccounts}
                onManageProfiles={handleManageProfiles}
              />
            )}
          </div>

          {/* Returns & Orders */}
          <Link href="/orders" className="hidden lg:flex flex-col rounded border border-transparent px-2 py-1 leading-tight hover:border-white shrink-0 ml-1">
            <span className="text-[11px] text-[#ccc]">Returns</span>
            <span className="text-[13px] font-bold">&amp; Orders</span>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="flex items-center gap-1 rounded border border-transparent px-2 py-1 hover:border-white shrink-0 ml-1">
            <span className="relative">
              <ShoppingCart size={30} />
              <span className="absolute -top-1 left-[14px] min-w-[18px] text-center rounded-full bg-[#f08804] px-[3px] text-[12px] font-bold text-[#131921] leading-[18px]">
                {cartCount}
              </span>
            </span>
            <span className="hidden sm:inline text-[13px] font-bold">Cart</span>
          </Link>
        </div>

        {/* ── Row 2 — nav links ── */}
        <nav className="sticky top-0 z-50 flex items-center gap-0 overflow-x-auto whitespace-nowrap bg-[#232f3e] px-2 py-0 text-white h-[38px] scrollbar-hide">
          {/* ALL button — opens sidebar */}
          <button
            type="button"
            onClick={() => setShowAllMenu(true)}
            className="flex items-center gap-1 rounded border border-transparent px-2 py-1 text-[13px] font-bold hover:border-white shrink-0 h-full"
          >
            <Menu size={17} /> All
          </button>

          {NAV_LINKS.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-0.5 rounded border border-transparent px-2 py-1 text-[13px] hover:border-white shrink-0 h-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { scrollbar-width: none; }
      `}</style>

      <LocationModal />

      {/* All Menu Sidebar */}
      <AllMenuSidebar
        open={showAllMenu}
        onClose={() => setShowAllMenu(false)}
        userName={user?.name}
      />
    </>
  );
}
