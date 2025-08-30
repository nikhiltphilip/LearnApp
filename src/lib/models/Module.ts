import mongoose, { Schema, Document } from 'mongoose'

export interface IResource {
  type: 'link' | 'video' | 'article'
  title: string
  url?: string
  embedId?: string
  content?: string
}

export interface IPracticeSession {
  instructions: string
  starterCode: string
  expectedOutput: string
  hints: string[]
  solution: string
}

export interface IQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface IAssessment {
  questions: IQuestion[]
  passingScore: number
  timeLimit: number
}

export interface IModule extends Document {
  title: string
  technologyId: mongoose.Types.ObjectId
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  order: number
  content: {
    theory: string
    resources: IResource[]
  }
  practiceSession: IPracticeSession
  assessment: IAssessment
  createdAt: Date
}

const ResourceSchema = new Schema({
  type: { type: String, enum: ['link', 'video', 'article'], required: true },
  title: { type: String, required: true },
  url: String,
  embedId: String,
  content: String
}, { _id: false })

const PracticeSessionSchema = new Schema({
  instructions: { type: String, required: true },
  starterCode: { type: String, required: true },
  expectedOutput: { type: String, required: true },
  hints: [{ type: String }],
  solution: { type: String, required: true }
}, { _id: false })

const QuestionSchema = new Schema({
  question: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: Number, required: true },
  explanation: { type: String, required: true }
}, { _id: false })

const AssessmentSchema = new Schema({
  questions: [QuestionSchema],
  passingScore: { type: Number, required: true, default: 70 },
  timeLimit: { type: Number, required: true, default: 600 }
}, { _id: false })

const ModuleSchema: Schema = new Schema({
  title: { type: String, required: true },
  technologyId: { type: Schema.Types.ObjectId, ref: 'Technology', required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  order: { type: Number, required: true },
  content: {
    theory: { type: String, required: true },
    resources: [ResourceSchema]
  },
  practiceSession: PracticeSessionSchema,
  assessment: AssessmentSchema,
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Module || mongoose.model<IModule>('Module', ModuleSchema)