import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from './AdminContext';
import { assetUrl } from '../utils/asset';
import {
  LayoutDashboard,
  FileText,
  Inbox,
  Image,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Layers,
  Bell,
  Database,
  Sparkles,
  User,
  ChevronDown,
} from 'lucide-react';

export default function AdminLayout({ children }) {
  const { user, logout, apiFetch } = useAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [systemStats, setSystemStats] = useState(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let mounted = true;
    async function loadQuickStats() {
      try {
        const res = await apiFetch('/api/admin/stats');
        if (mounted && res) {
          setSystemStats(res);
        }
      } catch (e) {}
    }
    loadQuickStats();
    return () => {
      mounted = false;
    };
  }, [apiFetch]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setNotificationsOpen(false);
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLogout = async () => {
    setProfileMenuOpen(false);
    await logout();
    navigate('/admin/login');
  };

  const userInitials = (user?.name || 'Softtex Admin')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  const unreadCount = systemStats?.unread_messages || systemStats?.pending_rfqs || null;

  const navGroups = [
    {
      title: 'Overview',
      items: [
        {
          label: 'Dashboard',
          desc: 'KPIs & live activity',
          path: '/admin',
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: 'Content & Media',
      items: [
        {
          label: 'Pages Management',
          desc: 'Home, About & Contact',
          path: '/admin/pages',
          icon: FileText,
        },
        {
          label: 'Product Galleries',
          desc: 'Brand & style catalog',
          path: '/admin/galleries',
          icon: Image,
        },
        {
          label: 'Media Library',
          desc: 'Photos, logos & PDFs',
          path: '/admin/media',
          icon: Layers,
        },
        {
          label: 'Inquiries & RFQs',
          desc: 'Buyer quotes & leads',
          path: '/admin/inquiries',
          icon: Inbox,
          badge: unreadCount,
        },
      ],
    },
    {
      title: 'Growth & System',
      items: [
        {
          label: 'SEO Blog & AI Studio',
          desc: 'Articles & keywords',
          path: '/admin/blog',
          icon: Sparkles,
        },
        {
          label: 'Security & Speed',
          desc: 'Firewall & cache',
          path: '/admin/security',
          icon: Shield,
        },
        {
          label: 'Site Settings',
          desc: 'Branding & contacts',
          path: '/admin/settings',
          icon: Settings,
        },
      ],
    },
  ];

  const brandLogoRaw =
    typeof window !== 'undefined'
      ? window.__SOFTTEX_SETTINGS__?.admin_logo || window.__SOFTTEX_SETTINGS__?.site_logo || 'images/softtex-logo.png'
      : 'images/softtex-logo.png';
  const brandLogoSrc = assetUrl(brandLogoRaw);

  // Compute breadcrumbs
  const path = location.pathname.replace(/^\/admin/, '') || '';
  const getBreadcrumb = () => {
    if (!path || path === '/') return 'Dashboard Overview';
    if (path.startsWith('/pages/edit')) return 'Pages Management › Edit Page';
    if (path.startsWith('/pages')) return 'Pages Management › Catalog';
    if (path.startsWith('/inquiries')) return 'Buyer Inquiries & Leads';
    if (path.startsWith('/galleries')) return 'Brand Portfolios';
    if (path.startsWith('/media')) return 'Global Media Library';
    if (path.startsWith('/blog')) return 'SEO Blog Engine & Keywords';
    if (path.startsWith('/security')) return 'Security Shield & Database Speed Engine';
    if (path.startsWith('/settings')) return 'Global Site Settings';
    if (path.startsWith('/profile')) return 'Profile & Account Security';
    return 'Management';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans selection:bg-amber-500/20 selection:text-amber-900">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0b1729] text-white border-b border-slate-800 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shadow-xs overflow-hidden">
            <img src={brandLogoSrc} alt="Softtex" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-wide text-white block leading-none">SOFTTEX CMS</span>
            <span className="text-[10px] text-amber-400 font-semibold">Admin Panel</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/admin/profile"
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 text-slate-950 font-black text-xs flex items-center justify-center ring-2 ring-white/20"
            title="Profile"
          >
            {userInitials}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Executive Deep-Navy Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-y-0 left-0 flex w-72' : 'hidden'
        } md:flex md:sticky md:top-0 md:h-screen md:w-[272px] bg-gradient-to-b from-[#0b1729] via-[#0f223d] to-[#0a1526] text-slate-200 border-r border-slate-800/80 flex-shrink-0 flex-col justify-between z-50 shadow-xl`}
      >
        {/* Top Brand + Scrollable Nav */}
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand header */}
          <div className="px-4 py-4 border-b border-white/[0.08] flex items-center justify-between">
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 group min-w-0">
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-xl bg-white border border-white/20 flex items-center justify-center p-1.5 overflow-hidden shadow-md group-hover:scale-105 transition">
                  <img
                    src={brandLogoSrc}
                    alt="Softtex Logo"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0b1729]" />
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm tracking-tight text-white group-hover:text-amber-300 transition flex items-center gap-1.5 truncate">
                  <span>SOFTTEX CMS</span>
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-medium mt-0.5">
                  <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/25 font-bold font-mono text-[10px]">
                    v2.5
                  </span>
                  <span className="truncate text-slate-300/80">Executive Portal</span>
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              aria-label="Close Menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Categorized Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <div className="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400/80">
                  {group.title}
                </div>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const isItemActive = item.exact
                      ? location.pathname === item.path
                      : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.exact}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`relative flex items-center justify-between px-2.5 py-2 rounded-xl transition-all duration-150 group ${
                          isItemActive
                            ? 'bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-white/[0.03] text-white border border-amber-400/30 shadow-sm'
                            : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent'
                        }`}
                      >
                        {isItemActive && (
                          <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-amber-400" />
                        )}

                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                              isItemActive
                                ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/30'
                                : 'bg-white/[0.06] text-slate-300 group-hover:bg-white/[0.12] group-hover:text-amber-300'
                            }`}
                          >
                            <item.icon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0">
                            <div className={`text-[12.5px] leading-tight truncate ${isItemActive ? 'font-bold text-white' : 'font-semibold text-slate-200 group-hover:text-white'}`}>
                              {item.label}
                            </div>
                            <div className={`text-[10px] truncate mt-0.5 ${isItemActive ? 'text-amber-200/80' : 'text-slate-400/80 group-hover:text-slate-300/80'}`}>
                              {item.desc}
                            </div>
                          </div>
                        </div>

                        {item.badge ? (
                          <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950 shadow-xs shrink-0">
                            {item.badge}
                          </span>
                        ) : isItemActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mr-1" />
                        ) : null}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Database & Diagnostics Footer */}
        <div className="p-3.5 border-t border-white/[0.08] space-y-2.5 bg-slate-950/35">
          {/* Active Database Badge */}
          <div className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Database className="w-3 h-3 text-emerald-400" />
                Database Engine
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {systemStats?.system?.db_driver || 'MYSQL'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-200 truncate font-medium">
              {systemStats?.system?.db_name || 'softtex_db'}
              <span className="text-slate-400 text-[10px]"> (localhost)</span>
            </div>
          </div>

          {/* Admin User Card */}
          <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center text-xs text-slate-950 font-black shrink-0 shadow-xs">
                {(user?.name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-white truncate">
                  {user?.name || 'Administrator'}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {user?.email || 'admin@softtexfashions.com'}
                </div>
              </div>
            </div>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30 shrink-0">
              Admin
            </span>
          </div>

          {/* Action links */}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition border border-white/10"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Live Website</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/25 text-rose-300 hover:text-rose-200 transition cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto min-h-screen bg-slate-50">
        {/* Top Desktop Navigation & Utility Header */}
        <header className="hidden md:flex items-center justify-between h-14 px-6 bg-white/95 border-b border-slate-200/80 backdrop-blur-md sticky top-0 z-30 shadow-2xs">
          {/* Breadcrumb Trail */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-600">
              <Shield className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium text-slate-400">Admin</span>
            <span className="text-slate-300">&rsaquo;</span>
            <span className="font-bold text-slate-900">{getBreadcrumb()}</span>
          </div>

          {/* Right Action Utilities */}
          <div className="flex items-center gap-2.5">
            {/* System Engine Health Pill */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 text-[11px] font-mono text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-emerald-700">
                {systemStats?.system?.db_driver || 'MYSQL'}
              </span>
              <span className="text-slate-300">&bull;</span>
              <span>PHP {systemStats?.system?.php_version?.substring(0, 3) || '8.2'}</span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-amber-700 font-semibold">{systemStats?.system?.latency || '1.2ms'}</span>
            </div>

            {/* Live Website Button */}
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Live Website</span>
            </Link>

            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileMenuOpen(false);
                }}
                className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition relative cursor-pointer"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {(systemStats?.unread_messages > 0 || systemStats?.pending_rfqs > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white" />
                )}
              </button>

              {/* Notification Popover Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-900">Recent Buyer Alerts</span>
                    <span className="text-[10px] text-amber-600 font-mono font-bold">Live</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {systemStats?.recent_inquiries && systemStats.recent_inquiries.length > 0 ? (
                      systemStats.recent_inquiries.slice(0, 3).map((item) => (
                        <Link
                          key={item.id}
                          to="/admin/inquiries"
                          onClick={() => setNotificationsOpen(false)}
                          className="block p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/60 transition border border-slate-100"
                        >
                          <div className="font-bold text-slate-900 text-xs">{item.name || 'New Buyer'}</div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {item.garments_type} &mdash; {item.target_quantity} pcs
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="py-4 text-center text-slate-400 text-xs">
                        No pending inquiries. All caught up!
                      </div>
                    )}
                  </div>
                  <Link
                    to="/admin/inquiries"
                    onClick={() => setNotificationsOpen(false)}
                    className="block text-center text-[11px] font-bold text-amber-600 hover:text-amber-700 pt-1"
                  >
                    View All Leads &rarr;
                  </Link>
                </div>
              )}
            </div>

            {/* Right-Side User Avatar Dropdown (Profile & Logout) */}
            <div className="relative pl-2 border-l border-slate-200/90" ref={profileRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(!profileMenuOpen);
                  setNotificationsOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={profileMenuOpen}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl hover:bg-slate-100/90 border border-transparent hover:border-slate-200/80 transition cursor-pointer"
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center shadow-xs ring-2 ring-amber-500/20">
                    {userInitials}
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </div>
                <div className="text-left hidden lg:block">
                  <div className="text-xs font-bold text-slate-900 leading-tight max-w-[130px] truncate">
                    {user?.name || 'Softtex Admin'}
                  </div>
                  <div className="text-[10px] font-medium text-slate-400 leading-tight">
                    Administrator
                  </div>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileMenuOpen ? 'rotate-180 text-slate-700' : ''}`} />
              </button>

              {profileMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/10 py-2 z-50"
                >
                  {/* User Info Header */}
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {userInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 truncate">
                        {user?.name || 'Softtex Admin'}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {user?.email || 'admin@softtexfashions.com'}
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-1.5 space-y-0.5">
                    <Link
                      to="/admin/profile"
                      role="menuitem"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-amber-50/80 transition"
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold leading-tight">Profile</div>
                        <div className="text-[10px] text-slate-400">Account &amp; password</div>
                      </div>
                    </Link>

                    <Link
                      to="/admin/settings"
                      role="menuitem"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition"
                    >
                      <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                        <Settings className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold leading-tight">Site Settings</div>
                        <div className="text-[10px] text-slate-400">Branding &amp; contacts</div>
                      </div>
                    </Link>
                  </div>

                  <div className="my-1 border-t border-slate-100" />

                  <div className="p-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                        <LogOut className="w-3.5 h-3.5" />
                      </div>
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Child Page Content */}
        <div className="p-4 sm:p-6 lg:p-7 flex-1 w-full max-w-[1480px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
