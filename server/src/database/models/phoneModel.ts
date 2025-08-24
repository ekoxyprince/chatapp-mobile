import mongoose, { Document, Model, Schema } from "mongoose";

export interface PhoneDocument extends Document {
  phone: string;
  code: number;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  isModified: (path?: string) => boolean;
}

const phoneSchema: Schema = new Schema<PhoneDocument>({
  phone: {
    type: String,
    required: true,
  },
  code: {
    type: Number,
    required: true,
  },
  isVerified: {
    type: Boolean,
    required: true,
    default: false,
  },
  createdAt: {
    type: Date,
    required: true,
    default: mongoose.now(),
  },
  updatedAt: {
    type: Date,
    required: true,
    default: mongoose.now(),
  },
});

phoneSchema.pre<PhoneDocument>("save", async function (next) {
  if (this.isModified()) {
    this.updatedAt = mongoose.now();
  }
  next();
});

const phoneModel: Model<PhoneDocument> = mongoose.model<PhoneDocument>(
  "Phone",
  phoneSchema
);

export default phoneModel;
