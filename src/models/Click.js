import mongoose from 'mongoose';

const clickSchema = new mongoose.Schema({
  urlId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Url',
    required: true,
    index: true,
  },
  ip: {
    type: String,
    default: 'unknown',
  },
  referrer: {
    type: String,
    default: 'direct',
  },
  browser: {
    type: String,
    default: 'unknown',
  },
  os: {
    type: String,
    default: 'unknown',
  },
  device: {
    type: String,
    default: 'unknown',
  },
  country: {
    type: String,
    default: 'unknown',
  },
  city: {
    type: String,
    default: 'unknown',
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Compound index for analytics queries
clickSchema.index({ urlId: 1, timestamp: -1 });

const Click = mongoose.model('Click', clickSchema);
export default Click;
