import mongoose, { Schema, models } from 'mongoose';
import { IPart } from '@/types';

const partSchema = new Schema<IPart>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    location: { type: String },
    imageBase64: { type: String }, // Menyimpan string Base64 langsung ke DB
  },
  { timestamps: true }
);

const Part = models.Part || mongoose.model<IPart>('Part', partSchema);

export default Part;