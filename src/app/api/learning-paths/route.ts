import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import { LearningPath, Technology } from '@/lib/models'

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const { technologies, specializationId, jobRoleId, userId } = await request.json()

    // Fetch the selected technologies with their modules
    const selectedTechnologies = await Technology.find({
      _id: { $in: technologies }
    }).populate('modules')

    // Create a learning path based on the selected technologies
    const learningPath = new LearningPath({
      userId: userId || 'guest', // For demo purposes, use 'guest' if no user ID
      jobRoleId,
      specializationId,
      selectedTechnologies: technologies,
      modules: [], // Will be populated based on technology modules
      progress: {
        completedModules: [],
        currentModule: null,
        overallProgress: 0
      },
      estimatedCompletionTime: calculateEstimatedTime(selectedTechnologies),
      status: 'active'
    })

    // Generate ordered modules from selected technologies
    const orderedModules = generateOrderedModules(selectedTechnologies)
    learningPath.modules = orderedModules

    await learningPath.save()

    return NextResponse.json({
      learningPathId: learningPath._id,
      modules: orderedModules,
      estimatedTime: learningPath.estimatedCompletionTime
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating learning path:', error)

    // Fallback mock response for development
    const requestBody = await request.json()
    const mockLearningPath = generateMockLearningPath(requestBody.technologies, requestBody.specializationId)
    return NextResponse.json(mockLearningPath, { status: 201 })
  }
}

// Helper function to calculate estimated completion time
function calculateEstimatedTime(technologies: any[]): number {
  return technologies.reduce((total, tech) => total + (tech.estimatedHours || 0), 0)
}

// Helper function to generate ordered modules from technologies
function generateOrderedModules(technologies: any[]): any[] {
  const modules: any[] = []
  let order = 1

  // Sort technologies by difficulty (beginner first)
  const sortedTechnologies = [...technologies].sort((a, b) => (a.difficulty || 0) - (b.difficulty || 0))

  sortedTechnologies.forEach(tech => {
    if (tech.modules && tech.modules.length > 0) {
      tech.modules.forEach((module: any) => {
        modules.push({
          moduleId: module._id,
          technologyId: tech._id,
          title: module.title,
          order: order++,
          completed: false
        })
      })
    } else {
      // If no modules exist, create a basic module for the technology
      modules.push({
        moduleId: `${tech._id}-intro`,
        technologyId: tech._id,
        title: `Introduction to ${tech.name}`,
        order: order++,
        completed: false
      })
    }
  })

  return modules
}

// Mock fallback function
function generateMockLearningPath(technologies: string[], specializationId: string) {
  const mockModules = technologies.map((techId, index) => ({
    moduleId: `${techId}-module-${index + 1}`,
    technologyId: techId,
    title: `Module ${index + 1} for ${techId}`,
    order: index + 1,
    completed: false
  }))

  return {
    learningPathId: `mock-${Date.now()}`,
    modules: mockModules,
    estimatedTime: mockModules.length * 10 // 10 hours per module
  }
}