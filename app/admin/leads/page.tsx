'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ExternalLink,
  Search,
  AlertCircle
} from 'lucide-react';
import { getSiteVisits, markVisitsRead } from '@/lib/actions/visit.actions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    setLoading(true);
    const { data } = await getSiteVisits();
    setLeads(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    const { success } = await markVisitsRead([id]);
    if (success) {
      toast.success('Marked as read');
      fetchLeads();
    }
  };

  return (
    <div className="p-10 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1A2B48] tracking-tight">Leads & Requests</h1>
          <p className="text-gray-500 font-medium">Track and manage site visit bookings from potential buyers.</p>
        </div>
      </div>

      {/* Main Container */}
      <div className="glass-card rounded-[2.5rem] bg-white overflow-hidden shadow-sm border-white/60">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-b border-gray-100/50 hover:bg-transparent">
              <TableHead className="py-6 px-8 font-bold text-[#1A2B48] text-xs uppercase tracking-widest">Customer Info</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest">Interested In</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest">Scheduled Visit</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest text-right px-8">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4} className="h-32 text-center text-gray-400 font-medium">Fetching leads...</TableCell></TableRow>
            ) : leads.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="h-32 text-center text-gray-400 font-medium">No leads found yet.</TableCell></TableRow>
            ) : leads.map((lead) => (
              <TableRow key={lead._id} className="border-b border-gray-100/50 hover:bg-gray-50/30 transition-colors group">
                <TableCell className="py-6 px-8">
                  <div>
                    <p className="font-bold text-[#1A2B48] text-sm flex items-center gap-2">
                       {lead.name}
                       {!lead.isRead && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                    </p>
                    <div className="flex items-center gap-4 mt-1.5">
                      <a href={`tel:${lead.phone}`} className="flex items-center gap-1.5 text-[11px] text-[#C5A059] font-bold hover:underline">
                        <Phone className="w-3 h-3" />
                        {lead.phone}
                      </a>
                      {lead.email && (
                        <a href={`mailto:${lead.email}`} className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium hover:text-[#1A2B48]">
                          <Mail className="w-3 h-3" />
                          Email
                        </a>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-[#1A2B48]">{lead.plotTitle}</p>
                    <Link href={`/plots/${lead.plotId}`} target="_blank">
                      <ExternalLink className="w-3 h-3 text-gray-300 hover:text-[#C5A059]" />
                    </Link>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A2B48]">
                      <Calendar className="w-3 h-3 text-[#C5A059]" />
                      {lead.visitDate}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                      <Clock className="w-3 h-3" />
                      {lead.visitTime}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right px-8">
                  {lead.isRead ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-gray-400">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      Viewed
                    </span>
                  ) : (
                    <Button 
                      size="sm" 
                      onClick={() => handleMarkAsRead(lead._id)}
                      className="rounded-xl h-8 text-[10px] font-black uppercase tracking-widest bg-[#1A2B48]/5 text-[#1A2B48] hover:bg-[#1A2B48] hover:text-white border-0 shadow-none"
                    >
                      Mark Processed
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
