import mongoose, { Schema, Document } from 'mongoose'

export interface ISpecialization extends Document {
  name: string
  jobRoleId: mongoose.Types.ObjectId
  technologies: mongoose.Types.ObjectId[]
  createdAt: Date
}

const SpecializationSchema: Schema = new Schema({
  name: { type: String, required: true },
  jobRoleId: { type: Schema.Types.ObjectId, ref: 'JobRole', required: true },
  technologies: [{ type: Schema.Types.ObjectId, ref: 'Technology' }],
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Specialization || mongoose.model<ISpecialization>('Specialization', SpecializationSchema)