import mongoose, { Schema, Document } from 'mongoose'

export interface ILearningPath extends Document {
  jobRoleId: mongoose.Types.ObjectId
  specializationId?: mongoose.Types.ObjectId
  technologyIds: mongoose.Types.ObjectId[]
  moduleSequence: mongoose.Types.ObjectId[]
  createdAt: Date
}

const LearningPathSchema: Schema = new Schema({
  jobRoleId: { type: Schema.Types.ObjectId, ref: 'JobRole', required: true },
  specializationId: { type: Schema.Types.ObjectId, ref: 'Specialization' },
  technologyIds: [{ type: Schema.Types.ObjectId, ref: 'Technology', required: true }],
  moduleSequence: [{ type: Schema.Types.ObjectId, ref: 'Module', required: true }],
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.LearningPath || mongoose.model<ILearningPath>('LearningPath', LearningPathSchema)