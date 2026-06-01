import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [100, 'Full name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      maxlength: [20, 'Phone cannot exceed 20 characters']
    },
    nationality: {
      type: String,
      required: [true, 'Nationality is required'],
      maxlength: [50, 'Nationality cannot exceed 50 characters']
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      enum: ['flight', 'national-tour', 'group-tour', 'family-tour', 'business-tour', 'visa', 'business-consultancy', 'real-estate']
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      maxlength: [100, 'Destination cannot exceed 100 characters']
    },
    travelDate: {
      type: Date,
      required: [true, 'Travel date is required']
    },
    travelers: {
      type: Number,
      required: [true, 'Number of travelers is required'],
      min: [1, 'At least 1 traveler required']
    },
    specialRequests: {
      type: String,
      maxlength: [500, 'Special requests cannot exceed 500 characters']
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
