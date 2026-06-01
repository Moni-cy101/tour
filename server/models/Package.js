import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Package title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['flight', 'national-tour', 'group-tour', 'family-tour', 'business-tour', 'visa', 'service']
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      maxlength: [100, 'Destination cannot exceed 100 characters']
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      maxlength: [50, 'Duration cannot exceed 50 characters']
    },
    priceFrom: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    highlights: {
      type: [String],
      default: []
    },
    includes: {
      type: [String],
      default: []
    },
    images: {
      type: [String],
      default: []
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.5
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model('Package', packageSchema);
