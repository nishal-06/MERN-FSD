const mongoose = require('mongoose');

const { ObjectId } = mongoose.Schema.Types;
const amountRange = 'Amount must be between 10,000 and 10,000,000';
const tenureRange = 'Tenure must be a whole number from 6 to 360';
const purposeRange = 'Purpose must be 10 to 200 characters';

const requestSchema = new mongoose.Schema(
  {
    user: { type: ObjectId, ref: 'User', required: true },
    loanType: {
      type: String,
      required: [true, 'Loan type is required'],
      enum: { values: ['HOME', 'PERSONAL', 'EDUCATION', 'VEHICLE'], message: 'Loan type must be HOME, PERSONAL, EDUCATION or VEHICLE' },
    },
    amount: {
      type: Number,
      cast: 'Amount must be a number',
      required: [true, 'Amount is required'],
      min: [10000, amountRange],
      max: [10000000, amountRange],
    },
    tenureMonths: {
      type: Number,
      cast: tenureRange,
      required: [true, 'Tenure is required'],
      min: [6, tenureRange],
      max: [360, tenureRange],
      validate: { validator: Number.isInteger, message: tenureRange },
    },
    purpose: {
      type: String,
      required: [true, 'Purpose is required'],
      trim: true,
      minlength: [10, purposeRange],
      maxlength: [200, purposeRange],
    },
    status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'], default: 'PENDING' },
    reviewedBy: { type: ObjectId, ref: 'User' },
    remarks: { type: String, trim: true, maxlength: [300, 'Remarks cannot exceed 300 characters'] },
    reviewedAt: Date,
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Request', requestSchema);
