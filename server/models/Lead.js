import mongoose from 'mongoose'

const leadSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    name: String,
    phone: String,
    city: String,
    vehicle: String,
    vehicleSlug: String,
    category: String,
    meta: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
)

export function getLeadModel() {
  return mongoose.models.Lead || mongoose.model('Lead', leadSchema)
}
