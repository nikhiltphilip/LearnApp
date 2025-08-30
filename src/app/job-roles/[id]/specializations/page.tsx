'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

// Mock data fallback
const getMockSpecializationsForJobRole = (jobRoleId: string) => {
  const specializationsData: Record<string, any[]> = {
    'web-dev': [
      {
        _id: 'frontend',
        name: 'Frontend Development',
        description: 'Create beautiful, responsive user interfaces with modern web technologies',
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
        estimatedHours: 120,
        difficulty: 'Intermediate'
      },
      {
        _id: 'backend',
        name: 'Backend Development',
        description: 'Build robust server-side applications and APIs',
        technologies: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
        estimatedHours: 100,
        difficulty: 'Intermediate'
      },
      {
        _id: 'fullstack',
        name: 'Full-Stack Development',
        description: 'Master both frontend and backend development',
        technologies: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
        estimatedHours: 200,
        difficulty: 'Advanced'
      }
    ],
    'data-engineer': [
      {
        _id: 'business-intelligence',
        name: 'Data Visualization Tools',
        description: 'Create compelling data visualizations and interactive dashboards',
        technologies: ['Power BI', 'Excel'],
        estimatedHours: 80,
        difficulty: 'Beginner'
      },
      {
        _id: 'data-analysis',
        name: 'Data Analysis',
        description: 'Extract insights and patterns from data using statistical methods',
        technologies: ['Python', 'Pandas', 'SQL', 'NumPy'],
        estimatedHours: 150,
        difficulty: 'Advanced'
      },
      {
        _id: 'cloud-version-control',
        name: 'Cloud Engineering & Version Control',
        description: 'Master cloud infrastructure, containerization, and collaborative development workflows',
        technologies: ['AWS', 'Docker', 'Git/GitHub', 'Kubernetes', 'Terraform'],
        estimatedHours: 180,
        difficulty: 'Advanced'
      }
    ],
    'mobile-dev': [
      {
        _id: 'ios',
        name: 'iOS Development',
        description: 'Create native iOS applications with Swift',
        technologies: ['Swift', 'SwiftUI', 'Xcode', 'Core Data'],
        estimatedHours: 140,
        difficulty: 'Intermediate'
      },
      {
        _id: 'android',
        name: 'Android Development',
        description: 'Build Android apps with Kotlin and modern tools',
        technologies: ['Kotlin', 'Android Studio', 'Jetpack Compose', 'Room'],
        estimatedHours: 130,
        difficulty: 'Intermediate'
      },
      {
        _id: 'cross-platform',
        name: 'Cross-Platform Development',
        description: 'Develop apps for multiple platforms with React Native',
        technologies: ['React Native', 'JavaScript', 'Expo', 'Native APIs'],
        estimatedHours: 120,
        difficulty: 'Intermediate'
      }
    ],
    'cloud-architect': [
      {
        _id: 'aws',
        name: 'AWS Solutions',
        description: 'Design and deploy scalable solutions on Amazon Web Services',
        technologies: ['AWS', 'EC2', 'S3', 'Lambda', 'CloudFormation'],
        estimatedHours: 160,
        difficulty: 'Advanced'
      },
      {
        _id: 'azure',
        name: 'Azure Cloud',
        description: 'Build cloud solutions with Microsoft Azure',
        technologies: ['Azure', 'VMs', 'Azure Functions', 'ARM Templates'],
        estimatedHours: 150,
        difficulty: 'Advanced'
      },
      {
        _id: 'devops',
        name: 'DevOps Engineering',
        description: 'Implement CI/CD pipelines and infrastructure automation',
        technologies: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
        estimatedHours: 140,
        difficulty: 'Advanced'
      }
    ]
  }

  return specializationsData[jobRoleId] || []
}

const getJobRoleName = (jobRoleId: string) => {
  const names: Record<string, string> = {
    'web-dev': 'Web Development',
    'data-engineer': 'Data Engineer',
    'mobile-dev': 'Mobile Development',
    'cloud-architect': 'Cloud Architecture'
  }
  return names[jobRoleId] || 'Unknown Role'
}

interface Specialization {
  _id: string
  name: string
  description: string
  technologies: any[]
  estimatedHours: number
  difficulty: string
}

interface SpecializationCardProps {
  specialization: {
    _id: string
    name: string
    description: string
    technologies: any[]
    estimatedHours: number
    difficulty: string
  }
  jobRoleId: string
}

function SpecializationCard({ specialization, jobRoleId }: SpecializationCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Link
      href={`/specializations/${specialization._id}/technologies?jobRole=${jobRoleId}`}
      className="group block p-8 bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
            {specialization.name}
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">{specialization.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(specialization.difficulty)}`}>
          {specialization.difficulty}
        </span>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Technologies you'll learn:</h4>
        <div className="flex flex-wrap gap-2">
          {specialization.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech._id || tech.name || tech}
              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
            >
              {tech.name || tech}
            </span>
          ))}
          {specialization.technologies.length > 4 && (
            <span className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-sm font-medium">
              +{specialization.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          ⏱️ {specialization.estimatedHours} hours
        </div>
        <div className="text-gray-400 group-hover:text-blue-600 transition-colors text-xl">
          →
        </div>
      </div>
    </Link>
  )
}

interface SpecializationsPageProps {
  params: {
    id: string
  }
}

export default function SpecializationsPage({ params }: SpecializationsPageProps) {
  const [specializations, setSpecializations] = useState<Specialization[]>([])
  const [loading, setLoading] = useState(true)
  const jobRoleName = getJobRoleName(params.id)

  useEffect(() => {
    const fetchSpecializations = async () => {
      try {
        const response = await fetch(`/api/job-roles/${params.id}/specializations`)
        if (response.ok) {
          const data = await response.json()
          setSpecializations(data)
        } else {
          // Fallback to mock data if API fails
          console.log('API not available, using mock data')
          setSpecializations(getMockSpecializationsForJobRole(params.id))
        }
      } catch (error) {
        console.log('Failed to fetch from API, using mock data:', error)
        setSpecializations(getMockSpecializationsForJobRole(params.id))
      } finally {
        setLoading(false)
      }
    }

    fetchSpecializations()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading specializations...</p>
        </div>
      </div>
    )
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
              <Link href="/job-roles" className="text-gray-600 hover:text-gray-900 transition-colors">
                ← Back to Roles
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
            🎯 Step 2 of 4
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your Specialization
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            You've selected: <span className="font-semibold text-blue-600">{jobRoleName}</span>
          </p>
          <p className="text-lg text-gray-500">
            Pick a specialization that aligns with your career goals and interests
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {specializations.map((specialization) => (
            <SpecializationCard
              key={specialization._id}
              specialization={specialization}
              jobRoleId={params.id}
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
            <div className="w-16 h-0.5 bg-blue-600"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-2">
                2
              </div>
              <span className="text-sm text-blue-600">Specialization</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 font-bold mb-2">
                3
              </div>
              <span className="text-sm text-gray-500">Technologies</span>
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