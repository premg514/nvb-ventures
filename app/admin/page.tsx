import { getAdminMetrics } from '@/lib/actions/plot.actions';
import { getUnreadVisitCount } from '@/lib/actions/visit.actions';
import { 
  Building2, 
  Map, 
  MapPin, 
  CheckCircle2, 
  Users, 
  ArrowUpRight,
  TrendingUp,
  Clock
} from 'lucide-react';

export default async function AdminDashboard() {
  const { data: metrics } = await getAdminMetrics();
  const { count: unreadVisits } = await getUnreadVisitCount();

  const cards = [
    { label: 'Total Plots', value: metrics?.total || 0, icon: Map, color: 'bg-blue-500' },
    { label: 'Featured', value: metrics?.featured || 0, icon: TrendingUp, color: 'bg-amber-500' },
    { label: 'Available', value: metrics?.available || 0, icon: CheckCircle2, color: 'bg-emerald-500' },
    { label: 'Sold Out', value: metrics?.sold || 0, icon: MapPin, color: 'bg-red-500' },
  ];

  return (
    <div className="p-10 space-y-10">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1A2B48] mb-2 tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 font-medium">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-2xl bg-white border border-gray-100 shadow-sm text-sm font-bold text-[#1A2B48] hover:bg-gray-50 transition-all">
            Refresh Data
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl bg-white border-white/60 shadow-sm group hover:-translate-y-1 transition-all duration-300">
            <div className={`w-12 h-12 rounded-2xl ${card.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <card.icon className={`w-6 h-6 text-${card.color.split('-')[1]}-600`} />
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">{card.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-[#1A2B48]">{card.value}</h3>
              <div className="p-2 rounded-xl bg-gray-50 text-[#C5A059]">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Secondary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Notifications / Leads Summary */}
        <div className="lg:col-span-2 glass-card p-8 rounded-[2.5rem] bg-white shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-extrabold text-[#1A2B48] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#C5A059]" />
              </div>
              Site Visit Requests
            </h4>
            {unreadVisits > 0 && (
              <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest">
                {unreadVisits} New
              </span>
            )}
          </div>
          
          <div className="space-y-4">
             {/* Mocking recent leads for now */}
             {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-gray-50/50 border border-gray-100 hover:border-[#C5A059]/30 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
                      <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1A2B48] leading-tight">Site Visit Request #{1024 + i}</p>
                      <p className="text-xs text-gray-400 mt-1 font-medium">Requested {i + 1} hour ago</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-xl text-xs font-bold text-[#C5A059] bg-[#C5A059]/5 hover:bg-[#C5A059] hover:text-white transition-all">
                    View Lead
                  </button>
                </div>
             ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] nvb-gradient text-white shadow-xl shadow-[#1A2B48]/20">
            <h4 className="text-lg font-bold mb-6">Quick Inventory Action</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-semibold text-sm">
                Add New Plot Listing
                <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-semibold text-sm">
                Feature a Plot
                <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
              </button>
            </div>
          </div>
          
          <div className="p-8 glass-card rounded-[2.5rem] bg-[#C5A059]/5 border-[#C5A059]/10">
            <h4 className="font-bold text-[#1A2B48] text-sm uppercase tracking-widest mb-4">System Status</h4>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-sm font-bold text-[#1A2B48]">Database Online</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">All systems operational. Plot data is synchronized.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
