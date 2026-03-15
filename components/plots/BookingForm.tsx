'use client';

import { useState } from 'react';
import { Calendar, Loader2 } from 'lucide-react';
import { bookSiteVisit } from '@/lib/actions/visit.actions';
import { toast } from 'sonner';

interface BookingFormProps {
  plotId: string;
  plotTitle: string;
  userId?: string;
}

export default function BookingForm({ plotId, plotTitle, userId }: BookingFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    visitDate: '',
    visitTime: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { success, error } = await bookSiteVisit({
      ...formData,
      plotId,
      plotTitle,
      userId,
    });

    if (success) {
      toast.success('Site Visit Scheduled!', {
        description: "Our team will contact you shortly to confirm.",
      });
      setFormData({ name: '', phone: '', visitDate: '', visitTime: '', email: '' });
    } else {
      toast.error(error || 'Failed to book visit.');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Your Name"
        required
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
      />
      <input
        type="tel"
        placeholder="Phone Number"
        required
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
      />
      <div className="grid grid-cols-2 gap-3">
        <div className="relative">
          <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="date"
            required
            value={formData.visitDate}
            onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
          />
        </div>
        <select
          required
          value={formData.visitTime}
          onChange={(e) => setFormData({ ...formData, visitTime: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
        >
          <option value="">Select Time</option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="12:00 PM">12:00 PM</option>
          <option value="02:00 PM">02:00 PM</option>
          <option value="04:00 PM">04:00 PM</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#1A2B48] text-white font-bold shadow-lg shadow-[#1A2B48]/15 hover:bg-[#2a4572] hover:-translate-y-1 transition-all disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Schedule Visit'}
      </button>
      <p className="text-[10px] text-center text-gray-400">
        By clicking, you agree to being contacted by our sales team.
      </p>
    </form>
  );
}
