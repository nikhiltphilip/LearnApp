'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

// Mock data for fallback
const mockJobRoles = [
  {
    _id: 'data-engineer',
    name: 'Data Engineer',
    description: 'Transforming data into actionable insights for business decisions',
    icon: '⚙️',
    specializations: [
      { name: 'Business Intelligence' },
      { name: 'Data Science' },
      { name: 'Machine Learning' }
    ]
  },
  {
    _id: 'web-dev',
    name: 'Web Development',
    description: 'Building modern web applications with cutting-edge technologies',
    icon: '💻',
    specializations: [
      { name: 'Frontend Development' },
      { name: 'Backend Development' },
      { name: 'Full-Stack Development' }
    ]
  },
  {
    _id: 'mobile-dev',
    name: 'Mobile Development',
    description: 'Creating innovative mobile applications for iOS and Android',
    icon: '📱',
    specializations: [
      { name: 'iOS Development' },
      { name: 'Android Development' },
      { name: 'Cross-Platform Development' }
    ]
  },
  {
    _id: 'cloud-architect',
    name: 'Cloud Architecture',
    description: 'Designing scalable cloud solutions and infrastructure',
    icon: '☁️',
    specializations: [
      { name: 'AWS Solutions' },
      { name: 'Azure Cloud' },
      { name: 'DevOps Engineering' }
    ]
  }
]

interface JobRole {
  _id: string
  name: string
  description: string
  icon: string
  specializations: any[]
}

interface JobRoleCardProps {
  jobRole: {
    _id: string
    name: string
    description: string
    icon: string
    specializations: any[]
  }
}

function JobRoleCard({ jobRole }: JobRoleCardProps) {
  return (
    <Link
      href={`/job-roles/${jobRole._id}/specializations`}
      className="group block p-8 bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center space-x-6">
        <div className="text-5xl">{jobRole.icon}</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
            {jobRole.name}
          </h3>
          <p className="text-gray-600 mb-3 leading-relaxed">{jobRole.description}</p>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              {jobRole.specializations.length} specializations available
            </p>
            <div className="flex -space-x-2">
              {jobRole.specializations.slice(0, 3).map((spec, index) => (
                <div
                  key={index}
                  className="w-8 h-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
                  title={spec.name}
                >
                  {spec.name.charAt(0)}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="text-gray-400 group-hover:text-blue-600 transition-colors text-xl">
          →
        </div>
      </div>
    </Link>
  )
}

export default function JobRolesPage() {
  const [jobRoles, setJobRoles] = useState<JobRole[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchJobRoles = async () => {
      try {
        const response = await fetch('/api/job-roles')
        if (response.ok) {
          const data = await response.json()
          setJobRoles(data)
        } else {
          // Fallback to mock data if API fails
          console.log('API not available, using mock data')
          setJobRoles(mockJobRoles)
        }
      } catch (error) {
        console.log('Failed to fetch from API, using mock data:', error)
        setJobRoles(mockJobRoles)
      } finally {
        setLoading(false)
      }
    }

    fetchJobRoles()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading career paths...</p>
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
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            🎯 Step 1 of 4
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your Career Path
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select a job role that interests you and start your personalized learning journey.
            Each path includes hands-on practice and skill assessments.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {jobRoles.map((jobRole) => (
            <JobRoleCard key={jobRole._id} jobRole={jobRole} />
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Your Learning Journey</h3>
          <div className="flex items-center justify-center space-x-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-2">
                1
              </div>
              <span className="text-sm text-gray-600">Choose Path</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 font-bold mb-2">
                2
              </div>
              <span className="text-sm text-gray-500">Specialization</span>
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