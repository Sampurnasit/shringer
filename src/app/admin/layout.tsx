'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  Sparkles,
  ShoppingBag,
  Image as ImageIcon,
  Tag,
  Users,
  Star,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Bell,
} from 'lucide-react';

const ADMIN_LINKS = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Appointments', href: '/admin/appointments', icon: Calendar },
  { name: 'Services', href: '/admin/services', icon: Sparkles },
  { name: 'Products (Aroma & Upahar)', href: '/admin/products', icon: ShoppingBag },
  { name: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
  { name: 'Offers & Packages', href: '/admin/offers', icon: Tag },
  { name: 'Customers & Loyalty', href: '/admin/customers', icon: Users },
  { name: 'Reviews', href: '/admin/reviews', icon: Star },
  { name: 'Website Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Skip layout wrapper on login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      router.push('/admin/login');
    } catch {
      router.push('/admin/login');
    }
  };

  return (
    <div className="min-h-screen bg-pink-bg flex flex-col md:flex-row text-pink-burgundy">
      {/* Mobile Topbar */}
      <div className="md:hidden bg-pink-burgundy text-white px-4 py-3 flex items-center justify-between border-b border-pink-rose/30">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-pink-blush/20 flex items-center justify-center text-pink-blush font-serif font-bold text-sm">
            NS
          </div>
          <span className="font-serif font-bold text-lg text-pink-blush">Admin Portal</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white p-1.5 rounded-lg hover:bg-pink-berry"
          aria-label="Toggle admin menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          isMobileMenuOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-pink-burgundy text-white flex-shrink-0 flex flex-col justify-between border-r border-pink-rose/20 z-40 transition-all`}
      >
        <div>
          {/* Brand Wordmark in Sidebar */}
          <div className="p-6 border-b border-white/10 hidden md:flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full border border-pink-primary flex items-center justify-center bg-pink-berry text-pink-blush">
              <span className="font-serif font-bold text-lg">NS</span>
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-white block">New Shringer</span>
              <span className="text-[10px] tracking-widest uppercase text-pink-blush font-semibold">
                Admin Management
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {ADMIN_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-pink-primary text-pink-dark font-bold shadow-luxury'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-pink-dark' : 'text-pink-rose'}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-pink-rose" />
            <span>Open Public Website</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-pink-rose hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-pink-rose/40 px-6 py-4 hidden md:flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>New Shringer Management</span>
            <span>/</span>
            <span className="font-semibold text-pink-burgundy capitalize">
              {pathname.replace('/admin', '') ? pathname.replace('/admin/', '').replace('-', ' ') : 'Overview'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full font-medium border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Database Connected
            </span>

            <div className="text-right">
              <span className="text-xs font-bold text-pink-burgundy block">Mrs. Anjali Basak</span>
              <span className="text-[10px] text-muted-foreground">Salon Director</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Children */}
        <div className="p-6 md:p-8 flex-grow">{children}</div>
      </main>
    </div>
  );
}
