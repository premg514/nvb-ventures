'use client';

import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Trash2, 
  Star, 
  ExternalLink,
  MapPin,
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  getPlots, 
  deletePlot, 
  toggleFeatured 
} from '@/lib/actions/plot.actions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import AddPlotForm from '@/components/admin/AddPlotForm';
import Link from 'next/link';

export default function AdminPlotsPage() {
  const [plots, setPlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const fetchPlots = async () => {
    setLoading(true);
    const { data } = await getPlots();
    setPlots(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPlots();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this plot?')) return;
    const { success } = await deletePlot(id);
    if (success) {
      toast.success('Plot deleted successfully');
      fetchPlots();
    } else {
      toast.error('Failed to delete plot');
    }
  };

  const handleToggleFeatured = async (id: string, current: boolean) => {
    const { success } = await toggleFeatured(id, !current);
    if (success) {
      toast.success(current ? 'Removed from featured' : 'Marked as featured');
      fetchPlots();
    }
  };

  const filteredPlots = plots.filter(plot => 
    plot.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plot.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-10 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1A2B48] tracking-tight">Inventory Management</h1>
          <p className="text-gray-500 font-medium">Add, update or manage your property listings.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger 
            render={
              <Button className="h-14 px-8 rounded-2xl bg-[#C5A059] hover:bg-[#D4B57A] shadow-lg shadow-[#C5A059]/20 font-bold gap-2">
                <Plus className="w-5 h-5" />
                Add New Plot
              </Button>
            }
          />
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] p-0 border-0 shadow-2xl">
            <div className="p-8">
               <DialogHeader className="mb-8">
                <DialogTitle className="text-2xl font-black text-[#1A2B48]">Publish New Listing</DialogTitle>
                <p className="text-gray-500 text-sm">Fill in the details to create a premium glassy listing.</p>
              </DialogHeader>
              <AddPlotForm />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search plots by name or location..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30 transition-all font-medium text-sm"
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="glass-card rounded-[2.5rem] bg-white overflow-hidden shadow-sm border-white/60">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="border-b border-gray-100/50 hover:bg-transparent">
              <TableHead className="py-6 px-8 font-bold text-[#1A2B48] text-xs uppercase tracking-widest">Plot Details</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest">Pricing & Size</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest text-center">Featured</TableHead>
              <TableHead className="font-bold text-[#1A2B48] text-xs uppercase tracking-widest text-right px-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4} className="h-32 text-center text-gray-400 font-medium">Loading inventory...</TableCell></TableRow>
            ) : filteredPlots.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="h-32 text-center text-gray-400 font-medium">No plots found.</TableCell></TableRow>
            ) : filteredPlots.map((plot) => (
              <TableRow key={plot._id} className="border-b border-gray-100/50 hover:bg-gray-50/30 transition-colors group">
                <TableCell className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-12 rounded-xl bg-gray-100 overflow-hidden shrink-0 shadow-sm border border-white">
                       {plot.images?.[0] ? <img src={plot.images[0]} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-300"><MapPin className="w-4 h-4" /></div>}
                    </div>
                    <div>
                      <p className="font-bold text-[#1A2B48] text-sm leading-tight group-hover:text-[#C5A059] transition-colors">{plot.title}</p>
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mt-1 font-bold italic">
                        <MapPin className="w-3 h-3 text-[#C5A059]" />
                        {plot.location}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <p className="text-sm font-black text-[#1A2B48]">₹{(plot.price / 100000).toFixed(1)}L</p>
                    <p className="text-[11px] font-bold text-gray-400">{plot.sizeAcres} Acres • {plot.approvalStatus}</p>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <button 
                    onClick={() => handleToggleFeatured(plot._id, plot.isFeatured)}
                    className={`p-3 rounded-2xl transition-all ${plot.isFeatured ? 'bg-amber-100 text-amber-600 shadow-sm' : 'bg-gray-50 text-gray-300 hover:bg-gray-100'}`}
                  >
                    <Star className={`w-5 h-5 ${plot.isFeatured ? 'fill-current' : ''}`} />
                  </button>
                </TableCell>
                <TableCell className="text-right px-8">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/plots/${plot._id}`} target="_blank">
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-[#1A2B48]/5 text-gray-400 hover:text-[#1A2B48]">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(plot._id)}
                      className="h-10 w-10 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
