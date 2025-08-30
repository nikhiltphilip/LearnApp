'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

// Mock data for technologies based on specialization
const getTechnologiesForSpecialization = (specializationId: string) => {
  const technologiesData: Record<string, any[]> = {
    'frontend': [
      {
        _id: 'react',
        name: 'React',
        description: 'Build interactive user interfaces with the most popular frontend library',
        category: 'Frontend',
        difficulty: 4,
        estimatedHours: 40,
        icon: '⚛️',
        prerequisites: []
      },
      {
        _id: 'typescript',
        name: 'TypeScript',
        description: 'Add static typing to JavaScript for better code quality and developer experience',
        category: 'Language',
        difficulty: 3,
        estimatedHours: 25,
        icon: '🔷',
        prerequisites: ['JavaScript Basics']
      },
      {
        _id: 'tailwind',
        name: 'Tailwind CSS',
        description: 'Utility-first CSS framework for rapid UI development',
        category: 'Styling',
        difficulty: 2,
        estimatedHours: 15,
        icon: '🎨',
        prerequisites: ['CSS Basics']
      },
      {
        _id: 'nextjs',
        name: 'Next.js',
        description: 'React framework for production with built-in SSR and routing',
        category: 'Framework',
        difficulty: 4,
        estimatedHours: 35,
        icon: '▲',
        prerequisites: ['React', 'JavaScript']
      }
    ],
    'backend': [
      {
        _id: 'nodejs',
        name: 'Node.js',
        description: 'JavaScript runtime for server-side development',
        category: 'Runtime',
        difficulty: 3,
        estimatedHours: 30,
        icon: '🟢',
        prerequisites: ['JavaScript']
      },
      {
        _id: 'mongodb',
        name: 'MongoDB',
        description: 'NoSQL document database for modern applications',
        category: 'Database',
        difficulty: 3,
        estimatedHours: 25,
        icon: '🍃',
        prerequisites: []
      },
      {
        _id: 'express',
        name: 'Express.js',
        description: 'Fast, unopinionated web framework for Node.js',
        category: 'Framework',
        difficulty: 3,
        estimatedHours: 20,
        icon: '🚂',
        prerequisites: ['Node.js']
      },
      {
        _id: 'mongodb',
        name: 'MongoDB',
        description: 'NoSQL document database for modern applications',
        category: 'Database',
        difficulty: 3,
        estimatedHours: 25,
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
        prerequisites: []
      },
      {
        _id: 'rest-api',
        name: 'REST APIs',
        description: 'Design and build RESTful web services',
        category: 'API',
        difficulty: 4,
        estimatedHours: 30,
        icon: '🔗',
        prerequisites: ['HTTP', 'JSON']
      }
    ],
    'business-intelligence': [
      {
        _id: 'powerbi',
        name: 'Power BI',
        description: 'Business analytics tool for data visualization',
        category: 'Analytics',
        difficulty: 2,
        estimatedHours: 25,
        icon: '📊',
        prerequisites: []
      },
      {
        _id: 'excel',
        name: 'Advanced Excel',
        description: 'Advanced Excel functions and data analysis techniques',
        category: 'Tools',
        difficulty: 2,
        estimatedHours: 20,
        icon: '📊',
        prerequisites: ['Basic Excel']
      }
    ],
    'data-science': [
      {
        _id: 'python',
        name: 'Python',
        description: 'Programming language for data analysis and scientific computing',
        category: 'Programming',
        difficulty: 3,
        estimatedHours: 40,
        icon: '🐍',
        prerequisites: []
      },
      {
        _id: 'pandas',
        name: 'Pandas',
        description: 'Data manipulation and analysis library for Python',
        category: 'Data Science',
        difficulty: 3,
        estimatedHours: 30,
        icon: '🐼',
        prerequisites: ['Python']
      },
      {
        _id: 'sql',
        name: 'SQL',
        description: 'Structured Query Language for database management and querying',
        category: 'Database',
        difficulty: 3,
        estimatedHours: 35,
        icon: '🗄️',
        prerequisites: []
      },
      {
        _id: 'numpy',
        name: 'NumPy',
        description: 'Fundamental package for scientific computing with Python',
        category: 'Data Science',
        difficulty: 3,
        estimatedHours: 25,
        icon: '🔢',
        prerequisites: ['Python']
      }
    ],
    'cloud-version-control': [
      {
        _id: 'aws',
        name: 'AWS',
        description: 'Amazon Web Services cloud computing platform',
        category: 'Cloud',
        difficulty: 4,
        estimatedHours: 50,
        icon: '☁️',
        prerequisites: []
      },
      {
        _id: 'docker',
        name: 'Docker',
        description: 'Containerization platform for application deployment',
        category: 'DevOps',
        difficulty: 3,
        estimatedHours: 30,
        icon: '🐳',
        prerequisites: []
      },
      {
        _id: 'git',
        name: 'Git/GitHub',
        description: 'Version control system and collaborative development platform',
        category: 'Version Control',
        difficulty: 2,
        estimatedHours: 20,
        icon: '📚',
        prerequisites: []
      },
      {
        _id: 'kubernetes',
        name: 'Kubernetes',
        description: 'Container orchestration platform for managing applications',
        category: 'DevOps',
        difficulty: 5,
        estimatedHours: 45,
        icon: '⎈',
        prerequisites: ['Docker']
      },
      {
        _id: 'terraform',
        name: 'Terraform',
        description: 'Infrastructure as code tool for cloud resource management',
        category: 'Infrastructure',
        difficulty: 4,
        estimatedHours: 35,
        icon: '🏗️',
        prerequisites: []
      }
    ]
  }

  return technologiesData[specializationId] || []
}

const getSpecializationName = (specializationId: string) => {
  const names: Record<string, string> = {
    'frontend': 'Frontend Development',
    'backend': 'Backend Development',
    'business-intelligence': 'Data Visualization Tools',
    'data-science': 'Data Analysis',
    'cloud-version-control': 'Cloud Engineering & Version Control'
  }
  return names[specializationId] || 'Unknown Specialization'
}

interface TechnologyCardProps {
  technology: {
    _id: string
    name: string
    description?: string
    category: string
    difficulty: number
    estimatedHours?: number
    icon?: string
    prerequisites?: string[]
  }
  isSelected: boolean
  onToggle: () => void
}

function TechnologyCard({ technology, isSelected, onToggle }: TechnologyCardProps) {
  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'bg-green-100 text-green-800'
    if (difficulty <= 3) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const getDifficultyLabel = (difficulty: number) => {
    if (difficulty <= 2) return 'Beginner'
    if (difficulty <= 3) return 'Intermediate'
    return 'Advanced'
  }

  const getTechnologyIcon = (techName: string) => {
    const iconMap: Record<string, string> = {
      'React': '⚛️',
      'TypeScript': '🔷',
      'Tailwind CSS': '🎨',
      'Next.js': '▲',
      'Node.js': '🟢',
      'Express': '🚂',
      'MongoDB': '🍃',
      'REST APIs': '🔗',
      'Power BI': '📊',
      'Excel': '📊',
      'Python': '🐍',
      'Pandas': '🐼',
      'SQL': '🗄️',
      'NumPy': '🔢',
      'AWS': '☁️',
      'Docker': '🐳',
      'Git/GitHub': '📚',
      'Kubernetes': '⎈',
      'Terraform': '🏗️',
      'Swift': '📱',
      'SwiftUI': '📱',
      'Xcode': '📱',
      'Core Data': '💾',
      'Kotlin': '📱',
      'Android Studio': '🤖',
      'Jetpack Compose': '🤖',
      'Room': '💾',
      'React Native': '📱',
      'Expo': '📱',
      'EC2': '☁️',
      'S3': '☁️',
      'Lambda': '⚡',
      'CloudFormation': '☁️',
      'Azure VMs': '☁️',
      'Azure Functions': '⚡',
      'ARM Templates': '☁️',
      'Jenkins': '🔧'
    }
    return iconMap[techName] || '⚙️'
  }

  return (
    <div
      className={`relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-blue-500 bg-blue-50 shadow-lg'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{technology.icon || getTechnologyIcon(technology.name)}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{technology.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(technology.difficulty)}`}>
              {getDifficultyLabel(technology.difficulty)}
            </span>
          </div>
        </div>
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
          isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
        }`}>
          {isSelected && <span className="text-white text-sm">✓</span>}
        </div>
      </div>

      <p className="text-gray-600 mb-4">{technology.description || 'Learn this essential technology for your career growth.'}</p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="text-gray-500">⏱️ {technology.estimatedHours || 20}h</span>
          <span className="text-gray-500">📚 {technology.category || 'Technology'}</span>
        </div>
        {(technology.prerequisites && technology.prerequisites.length > 0) && (
          <div className="text-xs text-gray-500">
            Prerequisites: {technology.prerequisites.join(', ')}
          </div>
        )}
      </div>
    </div>
  )
}

interface TechnologiesPageProps {
  params: {
    id: string
  }
}

export default function TechnologiesPage({ params }: TechnologiesPageProps) {
  const searchParams = useSearchParams()
  const jobRoleId = searchParams.get('jobRole') || ''

  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([])
  const [technologies, setTechnologies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const specializationName = getSpecializationName(params.id)

  useEffect(() => {
    const fetchTechnologies = async () => {
      try {
        const response = await fetch(`/api/specializations/${params.id}/technologies`)
        if (response.ok) {
          const data = await response.json()
          setTechnologies(data)
        } else {
          // Fallback to mock data if API fails
          console.log('API not available, using mock data')
          setTechnologies(getTechnologiesForSpecialization(params.id))
        }
      } catch (error) {
        console.log('Failed to fetch from API, using mock data:', error)
        setTechnologies(getTechnologiesForSpecialization(params.id))
      } finally {
        setLoading(false)
      }
    }

    fetchTechnologies()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading technologies...</p>
        </div>
      </div>
    )
  }

  const toggleTechnology = (techId: string) => {
    setSelectedTechnologies(prev =>
      prev.includes(techId)
        ? prev.filter(id => id !== techId)
        : [...prev, techId]
    )
  }

  const handleGeneratePath = async () => {
    try {
      const response = await fetch('/api/learning-paths', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          technologies: selectedTechnologies,
          specializationId: params.id,
          jobRoleId: jobRoleId,
          userId: 'guest' // For demo purposes
        })
      })

      if (response.ok) {
        const data = await response.json()
        window.location.href = `/learning-path?pathId=${data.learningPathId}&technologies=${selectedTechnologies.join(',')}&specialization=${params.id}&jobRole=${jobRoleId}`
      } else {
        // Fallback to direct navigation if API fails
        window.location.href = `/learning-path?technologies=${selectedTechnologies.join(',')}&specialization=${params.id}&jobRole=${jobRoleId}`
      }
    } catch (error) {
      console.log('Failed to generate learning path, using fallback:', error)
      // Fallback to direct navigation
      window.location.href = `/learning-path?technologies=${selectedTechnologies.join(',')}&specialization=${params.id}&jobRole=${jobRoleId}`
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TL</span>
              </div>
              <span className="text-xl font-bold text-gray-900">TechLearn</span>
            </Link>
            <div className="flex items-center space-x-6">
              <Link href={`/job-roles/${jobRoleId}/specializations`} className="text-gray-600 hover:text-gray-900 transition-colors">
                ← Back to Specializations
              </Link>
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            🎯 Step 3 of 4
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Select Technologies
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Specialization: <span className="font-semibold text-blue-600">{specializationName}</span>
          </p>
          <p className="text-lg text-gray-500">
            Choose the technologies you want to learn. Select at least 2 to continue.
          </p>
        </div>

        {/* Selection Summary */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Selected Technologies ({selectedTechnologies.length})
              </h3>
              <p className="text-gray-600 text-sm">
                {selectedTechnologies.length === 0 && "Select technologies to continue"}
                {selectedTechnologies.length === 1 && "Select at least one more technology"}
                {selectedTechnologies.length >= 2 && "Great! You're ready to generate your learning path"}
              </p>
            </div>
            <button
              onClick={handleGeneratePath}
              disabled={selectedTechnologies.length < 2}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedTechnologies.length >= 2
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Generate Learning Path
            </button>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {technologies.map((technology) => (
            <TechnologyCard
              key={technology._id}
              technology={technology}
              isSelected={selectedTechnologies.includes(technology._id)}
              onToggle={() => toggleTechnology(technology._id)}
            />
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Your Learning Journey</h3>
          <div className="flex items-center justify-center space-x-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mb-2">
                ✓
              </div>
              <span className="text-sm text-green-600">Choose Path</span>
            </div>
            <div className="w-16 h-0.5 bg-green-600"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mb-2">
                ✓
              </div>
              <span className="text-sm text-green-600">Specialization</span>
            </div>
            <div className="w-16 h-0.5 bg-blue-600"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-2">
                3
              </div>
              <span className="text-sm text-blue-600">Technologies</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 font-bold mb-2">
                4
              </div>
              <span className="text-sm text-gray-500">Start Learning</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}