import { z } from 'zod';

const landmarkSchema = z.object({
  name: z.string().min(1, { message: 'Landmark name is required' }),
  distance: z.string().min(1, { message: 'Distance is required' }),
});

export const plotFormSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  mediaType: z.enum(['images', 'youtube']),
  images: z.array(z.string()).optional(),
  youtubeUrl: z.string().optional(),
  sizeAcres: z.number({ error: 'Size must be a number' }).positive({ message: 'Size must be a positive number' }),
  approvalStatus: z.enum(['RUDA', 'DTCP', 'Clear Title']),
  landmarks: z.array(landmarkSchema).min(1, { message: 'At least one landmark is required' }),
  advantages: z.array(z.string()).min(1, { message: 'At least one advantage is required' }),
  isFeatured: z.boolean(),
  price: z.number().positive().optional(),
  location: z.string().min(2, { message: 'Location is required' }),
  availability: z.enum(['Available', 'Sold', 'Reserved']),
});

export type PlotFormValues = z.infer<typeof plotFormSchema>;
