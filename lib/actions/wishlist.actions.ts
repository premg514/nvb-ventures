'use server';

import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';

export async function toggleWishlist(userId: string, plotId: string) {
  try {
    await connectDB();
    const user = await User.findById(userId);
    if (!user) return { success: false, error: 'User not found' };

    const plotObjectId = new mongoose.Types.ObjectId(plotId);
    const isWishlisted = user.wishlist.some((id: any) => id.equals(plotObjectId));

    if (isWishlisted) {
      user.wishlist = user.wishlist.filter((id: any) => !id.equals(plotObjectId));
    } else {
      user.wishlist.push(plotObjectId);
    }

    await user.save();
    revalidatePath('/wishlist');
    return { success: true, wishlisted: !isWishlisted };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getUserWishlist(userId: string) {
  try {
    await connectDB();
    const user = await User.findById(userId).populate('wishlist').lean();
    if (!user) return { success: false, data: [] };
    return { success: true, data: JSON.parse(JSON.stringify(user.wishlist)) };
  } catch (error: any) {
    return { success: false, data: [] };
  }
}

export async function getUserById(userId: string) {
  try {
    await connectDB();
    const user = await User.findById(userId).lean();
    if (!user) return { success: false, data: null };
    return { success: true, data: JSON.parse(JSON.stringify(user)) };
  } catch (error: any) {
    return { success: false, data: null };
  }
}
