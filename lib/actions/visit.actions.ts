'use server';

import { connectDB } from '@/lib/db';
import SiteVisit from '@/models/SiteVisit';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const visitSchema = z.object({
  plotId: z.string().min(1),
  plotTitle: z.string().min(1),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  email: z.string().email().optional().or(z.literal('')),
  visitDate: z.string().min(1, 'Please select a date'),
  visitTime: z.string().min(1, 'Please select a time'),
  userId: z.string().optional(),
});

export type VisitFormValues = z.infer<typeof visitSchema>;

export async function bookSiteVisit(data: VisitFormValues) {
  try {
    const validated = visitSchema.safeParse(data);
    if (!validated.success) {
      return { success: false, error: 'Please fill all required fields correctly.' };
    }
    await connectDB();
    await SiteVisit.create(validated.data);
    revalidatePath('/admin/leads');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to book visit.' };
  }
}

export async function getSiteVisits() {
  try {
    await connectDB();
    const visits = await SiteVisit.find().sort({ createdAt: -1 }).lean();
    return { success: true, data: JSON.parse(JSON.stringify(visits)) };
  } catch (error: any) {
    return { success: false, error: error.message, data: [] };
  }
}

export async function getUnreadVisitCount() {
  try {
    await connectDB();
    const count = await SiteVisit.countDocuments({ isRead: false });
    return { success: true, count };
  } catch (error: any) {
    return { success: false, count: 0 };
  }
}

export async function markVisitsRead(ids: string[]) {
  try {
    await connectDB();
    await SiteVisit.updateMany({ _id: { $in: ids } }, { isRead: true });
    revalidatePath('/admin/leads');
    return { success: true };
  } catch (error: any) {
    return { success: false };
  }
}
