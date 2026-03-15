import mongoose, { Schema, model, models } from 'mongoose';

export interface IPlot {
  title: string;
  description: string;
  mediaType: 'images' | 'youtube';
  images: string[];
  youtubeUrl?: string;
  sizeAcres: number;
  approvalStatus: 'RUDA' | 'DTCP' | 'Clear Title';
  landmarks: { name: string; distance: string }[];
  advantages: string[];
  isFeatured: boolean;
  price?: number;
  location: string;
  availability: 'Available' | 'Sold' | 'Reserved';
  createdAt: Date;
  updatedAt: Date;
}

const PlotSchema = new Schema<IPlot>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    mediaType: { type: String, enum: ['images', 'youtube'], default: 'images' },
    images: [{ type: String }],
    youtubeUrl: { type: String },
    sizeAcres: { type: Number, required: true },
    approvalStatus: {
      type: String,
      enum: ['RUDA', 'DTCP', 'Clear Title'],
      required: true,
    },
    landmarks: [
      {
        name: { type: String, required: true },
        distance: { type: String, required: true },
      },
    ],
    advantages: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    price: { type: Number },
    location: { type: String, required: true },
    availability: {
      type: String,
      enum: ['Available', 'Sold', 'Reserved'],
      default: 'Available',
    },
  },
  { timestamps: true }
);

const Plot = models.Plot || model<IPlot>('Plot', PlotSchema);

export default Plot;
