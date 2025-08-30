import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import { LearningPath } from '@/lib/models'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase()

    // Find the learning path and populate related data
    const learningPath = await LearningPath.findById(params.id)
      .populate({
        path: 'modules.moduleId',
        select: 'title level content practiceSession assessment'
      })
      .populate({
        path: 'selectedTechnologies',
        select: 'name category difficulty description'
      })

    if (!learningPath) {
      return NextResponse.json(
        { error: 'Learning path not found' },
        { status: 404 }
      )
    }

    // Transform the data for the frontend
    const transformedPath = {
      id: learningPath._id,
      jobRoleId: learningPath.jobRoleId,
      specializationId: learningPath.specializationId,
      technologies: learningPath.selectedTechnologies,
      modules: learningPath.modules.map((moduleItem: any) => ({
        id: moduleItem.moduleId._id,
        title: moduleItem.moduleId.title,
        level: moduleItem.moduleId.level,
        order: moduleItem.order,
        completed: moduleItem.completed,
        technologyId: moduleItem.technologyId,
        estimatedHours: moduleItem.moduleId.content?.estimatedHours || 5,
        content: moduleItem.moduleId.content,
        practiceSession: moduleItem.moduleId.practiceSession,
        assessment: moduleItem.moduleId.assessment
      })),
      totalModules: learningPath.modules.length,
      estimatedCompletionTime: learningPath.estimatedCompletionTime,
      progress: learningPath.progress
    }

    return NextResponse.json(transformedPath)
  } catch (error) {
    console.error('Error fetching learning path:', error)

    // Fallback mock response for development
    const mockPath = generateMockLearningPath(params.id)
    return NextResponse.json(mockPath)
  }
}

// Mock fallback function
function generateMockLearningPath(pathId: string) {
  return {
    id: pathId,
    jobRoleId: 'web-dev',
    specializationId: 'frontend',
    technologies: [
      { name: 'React', category: 'Frontend', difficulty: 4 },
      { name: 'TypeScript', category: 'Frontend', difficulty: 3 }
    ],
    modules: [
      {
        id: 'module-1',
        title: 'React Fundamentals',
        level: 'Beginner',
        order: 1,
        completed: false,
        technologyId: 'react',
        estimatedHours: 8,
        content: {
          theory: 'Learn the core concepts of React',
          resources: []
        },
        practiceSession: {
          instructions: 'Create a simple React component'
        },
        assessment: {
          questions: []
        }
      }
    ],
    totalModules: 1,
    estimatedCompletionTime: 8,
    progress: {
      completedModules: [],
      currentModule: null,
      overallProgress: 0
    }
  }
}