'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Map, 
  Users, 
  Settings, 
  LogOut, 
  Building2,
  ChevronRight
} from 'lucide-react';
import { signOut } from 'next-auth/react';

const menuItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/plots', label: 'Manage Plots', icon: Map },
  { href: '/admin/leads', label: 'Leads & Requests', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#1A2B48] text-white flex flex-col h-screen sticky top-0 border-r border-white/5 shadow-2xl">
      {/* Brand Header */}
      <div className="p-8 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl nvb-gold-gradient flex items-center justify-center shadow-lg">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div className="text-xl font-bold tracking-tight">
            NVB <span className="text-[#C5A059]">Admin</span>
          </div>
        </Link>
      </div>

      {/* Nav Section */}
      <nav className="flex-1 p-6 space-y-2">
        <p className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] mb-6 px-4">Management</p>
        
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-white/10 text-white shadow-lg' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${isActive ? 'text-[#C5A059]' : 'text-inherit opacity-70'}`} />
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-[#C5A059]" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile/Logout */}
      <div className="p-6 border-t border-white/5">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-red-300/60 font-bold text-sm hover:bg-red-500/10 hover:text-red-400 transition-all group"
        >
          <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
