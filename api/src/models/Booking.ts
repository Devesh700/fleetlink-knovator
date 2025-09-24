import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  vehicleId: mongoose.Types.ObjectId;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: Date;
  endTime: Date;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    vehicleId: { 
      type: Schema.Types.ObjectId, 
      ref: 'Vehicle', 
      required: [true, 'Vehicle ID is required'] 
    },
    customerId: { 
      type: String, 
      required: [true, 'Customer ID is required'],
      trim: true,
      maxlength: [50, 'Customer ID cannot exceed 50 characters']
    },
    fromPincode: { 
      type: String, 
      required: [true, 'From pincode is required'],
      match: [/^\d{6}$/, 'Pincode must be 6 digits']
    },
    toPincode: { 
      type: String, 
      required: [true, 'To pincode is required'],
      match: [/^\d{6}$/, 'Pincode must be 6 digits']
    },
    startTime: { 
      type: Date, 
      required: [true, 'Start time is required']
    },
    endTime: { 
      type: Date, 
      required: [true, 'End time is required']
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled', 'completed'],
      default: 'confirmed'
    }
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

bookingSchema.index({ vehicleId: 1, startTime: 1, endTime: 1 });
bookingSchema.index({ customerId: 1, createdAt: -1 });
bookingSchema.index({ startTime: 1, endTime: 1 });

bookingSchema.pre('save', function(next) {
  if (this.endTime <= this.startTime) {
    next(new Error('End time must be after start time'));
  } else {
    next();
  }
});

export default mongoose.model<IBooking>('Booking', bookingSchema);
