import mongoose, { Schema, Document } from 'mongoose'

export interface ITechnology extends Document {
  name: string
  category: string
  difficulty: number
  modules: mongoose.Types.ObjectId[]
  prerequisites: mongoose.Types.ObjectId[]
  estimatedHours: number
  createdAt: Date
}

const TechnologySchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: { type: Number, required: true, min: 1, max: 5 },
  modules: [{ type: Schema.Types.ObjectId, ref: 'Module' }],
  prerequisites: [{ type: Schema.Types.ObjectId, ref: 'Technology' }],
  estimatedHours: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Technology || mongoose.model<ITechnology>('Technology', TechnologySchema)