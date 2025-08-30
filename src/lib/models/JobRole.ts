import mongoose, { Schema, Document } from 'mongoose'

export interface IJobRole extends Document {
  name: string
  description: string
  specializations: mongoose.Types.ObjectId[]
  icon: string
  createdAt: Date
}

const JobRoleSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  specializations: [{ type: Schema.Types.ObjectId, ref: 'Specialization' }],
  icon: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.JobRole || mongoose.model<IJobRole>('JobRole', JobRoleSchema)