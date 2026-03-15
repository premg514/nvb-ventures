'use server';

import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';
import Plot from '@/models/Plot';
import { plotFormSchema, type PlotFormValues } from '@/lib/validations/plot';

// Minimal MongoDB connection helper since we didn't check the existing one
// Assuming MONGODB_URI is in .env
async function connectDB() {
  if (mongoose.connections[0].readyState) return;
  
  if (!process.env.MONGODB_URI) {
    throw new Error('Please add your Mongo URI to .env.local');
  }

  await mongoose.connect(process.env.MONGODB_URI);
}

export async function createPlot(data: PlotFormValues) {
  try {
    // 1. Zod Re-validation on the server side
    const validatedData = plotFormSchema.safeParse(data);
    
    if (!validatedData.success) {
      return {
        success: false,
        error: "Validation failed. Please check your inputs.",
        validationErrors: validatedData.error.flatten().fieldErrors,
      };
    }

    // 2. Connect to the database
    await connectDB();

    // 3. Create the new plot
    const newPlot = await Plot.create(validatedData.data);

    // 4. Revalidate the admin path to show the new data immediately
    revalidatePath('/admin/plots');

    return {
      success: true,
      data: JSON.parse(JSON.stringify(newPlot)), // Serialize Mongoose object
    };
  } catch (error: any) {
    console.error('Error creating plot:', error);
    return {
      success: false,
      error: error.message || 'Failed to connect to database or create plot.',
    };
  }
}
