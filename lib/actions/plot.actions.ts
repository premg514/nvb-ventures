'use server';

import { connectDB } from '@/lib/db';
import Plot, { IPlot } from '@/models/Plot';
import { revalidatePath } from 'next/cache';
import { plotFormSchema, type PlotFormValues } from '@/lib/validations/plot';

export async function createPlot(data: PlotFormValues) {
  try {
    const validated = plotFormSchema.safeParse(data);
    if (!validated.success) {
      return { success: false, error: 'Validation failed.', validationErrors: validated.error.flatten().fieldErrors };
    }
    await connectDB();
    const newPlot = await Plot.create(validated.data);
    revalidatePath('/admin/plots');
    revalidatePath('/plots');
    return { success: true, data: JSON.parse(JSON.stringify(newPlot)) };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create plot.' };
  }
}

export async function updatePlot(id: string, data: Partial<PlotFormValues>) {
  try {
    await connectDB();
    const updated = await Plot.findByIdAndUpdate(id, data, { new: true });
    revalidatePath('/admin/plots');
    revalidatePath(`/plots/${id}`);
    revalidatePath('/plots');
    return { success: true, data: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deletePlot(id: string) {
  try {
    await connectDB();
    await Plot.findByIdAndDelete(id);
    revalidatePath('/admin/plots');
    revalidatePath('/plots');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function toggleFeatured(id: string, isFeatured: boolean) {
  try {
    await connectDB();
    await Plot.findByIdAndUpdate(id, { isFeatured });
    revalidatePath('/admin/plots');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getPlots(filters?: { approvalStatus?: string; availability?: string }) {
  try {
    await connectDB();
    const query: Record<string, any> = {};
    if (filters?.approvalStatus) query.approvalStatus = filters.approvalStatus;
    if (filters?.availability) query.availability = filters.availability;
    const plots = await Plot.find(query).sort({ isFeatured: -1, createdAt: -1 }).lean();
    return { success: true, data: JSON.parse(JSON.stringify(plots)) };
  } catch (error: any) {
    return { success: false, error: error.message, data: [] };
  }
}

export async function getPlotById(id: string) {
  try {
    await connectDB();
    const plot = await Plot.findById(id).lean();
    if (!plot) return { success: false, error: 'Plot not found', data: null };
    return { success: true, data: JSON.parse(JSON.stringify(plot)) };
  } catch (error: any) {
    return { success: false, error: error.message, data: null };
  }
}

export async function getFeaturedPlots() {
  try {
    await connectDB();
    const plots = await Plot.find({ isFeatured: true, availability: 'Available' }).limit(3).lean();
    return { success: true, data: JSON.parse(JSON.stringify(plots)) };
  } catch (error: any) {
    return { success: false, error: error.message, data: [] };
  }
}

export async function getAdminMetrics() {
  try {
    await connectDB();
    const [total, featured, available, sold] = await Promise.all([
      Plot.countDocuments(),
      Plot.countDocuments({ isFeatured: true }),
      Plot.countDocuments({ availability: 'Available' }),
      Plot.countDocuments({ availability: 'Sold' }),
    ]);
    return { success: true, data: { total, featured, available, sold } };
  } catch (error: any) {
    return { success: false, error: error.message, data: { total: 0, featured: 0, available: 0, sold: 0 } };
  }
}
