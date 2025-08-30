'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

// Mock learning path data
const generateLearningPath = (technologies: string[], specializationId: string, jobRoleId: string) => {
  const modules: any[] = []

  // Generate modules based on selected technologies
  technologies.forEach((techId) => {
    const techModules = getModulesForTechnology(techId)
    techModules.forEach((module) => {
      modules.push({
        ...module,
        order: modules.length + 1,
        technologyId: techId
      })
    })
  })

  return {
    jobRoleId,
    specializationId,
    technologies,
    modules,
    totalModules: modules.length,
    estimatedCompletionTime: modules.reduce((total, module) => total + module.estimatedHours, 0)
  }
}

const getModulesForTechnology = (techId: string) => {
  const modulesData: Record<string, any[]> = {
    'react': [
      {
        title: 'React Fundamentals',
        level: 'Beginner',
        estimatedHours: 8,
        content: {
          theory: 'Learn the core concepts of React including components, JSX, and props.',
          resources: [
            { type: 'link', title: 'React Official Docs', url: 'https://react.dev' },
            { type: 'video', title: 'React Crash Course', url: '#' }
          ]
        },
        practiceSession: {
          instructions: 'Create a simple React component that displays "Hello, World!"',
          starterCode: 'function App() {\n  return (\n    <div>\n      {/* Your code here */}\n    </div>\n  )\n}',
          expectedOutput: 'A React component rendering Hello World'
        },
        assessment: {
          questions: [
            {
              question: 'What is JSX?',
              options: ['A JavaScript framework', 'A syntax extension for JavaScript', 'A CSS preprocessor', 'A database query language'],
              correctAnswer: 1
            }
          ]
        }
      },
      {
        title: 'State and Props',
        level: 'Beginner',
        estimatedHours: 6,
        content: {
          theory: 'Understanding state management and data flow in React applications.',
          resources: [
            { type: 'link', title: 'State and Props Guide', url: '#' }
          ]
        },
        practiceSession: {
          instructions: 'Create a counter component with increment/decrement buttons',
          starterCode: '// Create a counter component with state',
          expectedOutput: 'Functional counter with + and - buttons'
        },
        assessment: {
          questions: [
            {
              question: 'When should you use state vs props?',
              options: ['Always use state', 'Always use props', 'Use state for internal data, props for external data', 'They are interchangeable'],
              correctAnswer: 2
            }
          ]
        }
      }
    ],
    'typescript': [
      {
        title: 'TypeScript Basics',
        level: 'Beginner',
        estimatedHours: 5,
        content: {
          theory: 'Introduction to TypeScript types, interfaces, and basic syntax.',
          resources: [
            { type: 'link', title: 'TypeScript Handbook', url: 'https://typescriptlang.org/docs' }
          ]
        },
        practiceSession: {
          instructions: 'Create typed interfaces for a user object',
          starterCode: '// Define interfaces for User, Address, etc.',
          expectedOutput: 'Properly typed TypeScript interfaces'
        },
        assessment: {
          questions: [
            {
              question: 'What is the benefit of TypeScript?',
              options: ['Faster runtime', 'Static type checking', 'Smaller bundle size', 'Better CSS support'],
              correctAnswer: 1
            }
          ]
        }
      }
    ],
    'nodejs': [
      {
        title: 'Node.js Fundamentals',
        level: 'Beginner',
        estimatedHours: 7,
        content: {
          theory: 'Learn Node.js basics including modules, file system, and HTTP server.',
          resources: [
            { type: 'link', title: 'Node.js Docs', url: 'https://nodejs.org/docs' }
          ]
        },
        practiceSession: {
          instructions: 'Create a simple HTTP server that responds with "Hello from Node.js"',
          starterCode: 'const http = require(\'http\');\n\n// Create server here',
          expectedOutput: 'HTTP server responding on port 3000'
        },
        assessment: {
          questions: [
            {
              question: 'What is Node.js?',
              options: ['A frontend framework', 'A JavaScript runtime', 'A database', 'A CSS library'],
              correctAnswer: 1
            }
          ]
        }
      }
    ]
  }

  return modulesData[techId] || []
}

interface ModuleCardProps {
  module: {
    title: string
    level: string
    estimatedHours: number
    order: number
    content: {
      theory: string
      resources: any[]
    }
    practiceSession: {
      instructions: string
    }
    assessment: {
      questions: any[]
    }
  }
  isCompleted: boolean
  isCurrent: boolean
  onStart: () => void
}

function ModuleCard({ module, isCompleted, isCurrent, onStart }: ModuleCardProps) {
  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className={`p-6 rounded-xl border-2 transition-all duration-300 ${
      isCompleted
        ? 'border-green-500 bg-green-50'
        : isCurrent
        ? 'border-blue-500 bg-blue-50 shadow-lg'
        : 'border-gray-200 bg-white hover:border-gray-300'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(module.level)}`}>
              {module.level}
            </span>
            <span className="text-sm text-gray-500">Module {module.order}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{module.content.theory}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500 mb-2">⏱️ {module.estimatedHours}h</div>
          {isCompleted && (
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex space-x-4 text-sm">
          <span className="text-gray-500">📚 {module.content.resources.length} resources</span>
          <span className="text-gray-500">💻 Practice included</span>
          <span className="text-gray-500">📝 {module.assessment.questions.length} questions</span>
        </div>
        <button
          onClick={onStart}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            isCompleted
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : isCurrent
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isCompleted ? 'Review' : isCurrent ? 'Start' : 'Locked'}
        </button>
      </div>
    </div>
  )
}

export default function LearningPathPage() {
  const searchParams = useSearchParams()
  const technologies = searchParams.get('technologies')?.split(',') || []
  const specializationId = searchParams.get('specialization') || ''
  const jobRoleId = searchParams.get('jobRole') || ''
  const pathId = searchParams.get('pathId') || ''

  const [currentModule, setCurrentModule] = useState(0)
  const [completedModules] = useState<number[]>([])
  const [learningPath, setLearningPath] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLearningPath = async () => {
      if (pathId) {
        try {
          // Try to fetch the learning path from API
          const response = await fetch(`/api/learning-paths/${pathId}`)
          if (response.ok) {
            const data = await response.json()
            setLearningPath(data)
          } else {
            // Fallback to mock data
            setLearningPath(generateLearningPath(technologies, specializationId, jobRoleId))
          }
        } catch (error) {
          console.log('Failed to fetch learning path, using mock data:', error)
          setLearningPath(generateLearningPath(technologies, specializationId, jobRoleId))
        }
      } else {
        // No path ID, generate mock path
        setLearningPath(generateLearningPath(technologies, specializationId, jobRoleId))
      }
      setLoading(false)
    }

    fetchLearningPath()
  }, [pathId, technologies, specializationId, jobRoleId])

  if (loading || !learningPath) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your learning path...</p>
        </div>
      </div>
    )
  }

  const handleStartModule = (moduleIndex: number) => {
    setCurrentModule(moduleIndex)
    // In a real app, this would navigate to the module page
    console.log(`Starting module ${moduleIndex + 1}: ${learningPath.modules[moduleIndex].title}`)
  }

  const progressPercentage = (completedModules.length / learningPath.totalModules) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TL</span>
              </div>
              <span className="text-xl font-bold text-gray-900">TechLearn</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-6">
            🎯 Step 4 of 4 - Your Learning Path is Ready!
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Your Personalized Learning Path
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Complete {learningPath.totalModules} modules to master your selected technologies
          </p>

          {/* Progress Overview */}
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-gray-900">Overall Progress</span>
              <span className="text-lg font-bold text-blue-600">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">{completedModules.length}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{learningPath.totalModules - completedModules.length}</div>
                <div className="text-sm text-gray-600">Remaining</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{learningPath.estimatedCompletionTime}</div>
                <div className="text-sm text-gray-600">Hours Total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Technologies Selected */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Selected Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {learningPath.technologies && learningPath.technologies.length > 0 ? (
              learningPath.technologies.map((tech: any) => (
                <span
                  key={tech._id || tech.name}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {tech.name || (typeof tech === 'string' ? tech.charAt(0).toUpperCase() + tech.slice(1).replace('-', ' ') : 'Unknown Tech')}
                </span>
              ))
            ) : (
              technologies.map((techId) => (
                <span
                  key={techId}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {techId.charAt(0).toUpperCase() + techId.slice(1).replace('-', ' ')}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Modules List */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Learning Modules</h2>
           {learningPath.modules.map((module: any, index: number) => (
             <ModuleCard
               key={index}
               module={module}
               isCompleted={completedModules.includes(index)}
               isCurrent={index === currentModule && !completedModules.includes(index)}
               onStart={() => handleStartModule(index)}
             />
           ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
            <p className="text-blue-100 mb-6">
              Begin with the first module and track your progress as you learn.
            </p>
            <button
              onClick={() => handleStartModule(0)}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Start First Module
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}