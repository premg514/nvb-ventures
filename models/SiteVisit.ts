import mongoose, { Schema, model, models } from 'mongoose';

export interface ISiteVisit {
  plotId: mongoose.Types.ObjectId;
  plotTitle: string;
  name: string;
  phone: string;
  email?: string;
  visitDate: string;
  visitTime: string;
  userId?: mongoose.Types.ObjectId;
  isRead: boolean;
  createdAt: Date;
}

const SiteVisitSchema = new Schema<ISiteVisit>(
  {
    plotId: { type: Schema.Types.ObjectId, ref: 'Plot', required: true },
    plotTitle: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    visitDate: { type: String, required: true },
    visitTime: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const SiteVisit = models.SiteVisit || model<ISiteVisit>('SiteVisit', SiteVisitSchema);
export default SiteVisit;
