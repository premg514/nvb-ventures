'use client';

import AdminSidebar from '@/components/admin/AdminSidebar';
import { Toaster, toast } from 'sonner';
import { useEffect, useRef } from 'react';
import { getUnreadVisitCount } from '@/lib/actions/visit.actions';
import { Bell } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const lastCountRef = useRef(0);

  useEffect(() => {
    const checkNotifications = async () => {
      const { success, count } = await getUnreadVisitCount();
      if (success && count > lastCountRef.current) {
        toast('New Site Visit Request!', {
          description: `You have ${count} pending interest requests.`,
          icon: <Bell className="w-4 h-4 text-[#C5A059]" />,
          duration: 10000,
        });
      }
      if (success) lastCountRef.current = count;
    };

    // Check every 30 seconds
    const interval = setInterval(checkNotifications, 30000);
    checkNotifications(); // Initial check

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <AdminSidebar />
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>
      <Toaster position="top-right" richColors />
    </div>
  );
}
