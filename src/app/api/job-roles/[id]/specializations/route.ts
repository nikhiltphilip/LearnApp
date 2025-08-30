import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import { JobRole } from '@/lib/models'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase()

    // Find the job role and populate its specializations
    const jobRole = await JobRole.findById(params.id).populate({
      path: 'specializations',
      populate: {
        path: 'technologies',
        select: 'name category difficulty description'
      }
    })

    if (!jobRole) {
      return NextResponse.json(
        { error: 'Job role not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(jobRole.specializations)
  } catch (error) {
    console.error('Error fetching specializations:', error)

    // Fallback mock data for development
    const mockSpecializations = getMockSpecializations(params.id)
    return NextResponse.json(mockSpecializations)
  }
}

// Mock data fallback function
function getMockSpecializations(jobRoleId: string) {
  const specializationsData: Record<string, any[]> = {
    'web-dev': [
      {
        _id: 'frontend',
        name: 'Frontend Development',
        description: 'Create beautiful, responsive user interfaces with modern web technologies',
        technologies: [
          { name: 'React', category: 'Frontend', difficulty: 4 },
          { name: 'TypeScript', category: 'Frontend', difficulty: 3 },
          { name: 'Tailwind CSS', category: 'Frontend', difficulty: 2 },
          { name: 'Next.js', category: 'Frontend', difficulty: 4 }
        ],
        estimatedHours: 120,
        difficulty: 'Intermediate'
      },
      {
        _id: 'backend',
        name: 'Backend Development',
        description: 'Build robust server-side applications and APIs',
        technologies: [
          { name: 'Node.js', category: 'Backend', difficulty: 3 },
          { name: 'Express', category: 'Backend', difficulty: 3 },
          { name: 'MongoDB', category: 'Backend', difficulty: 3 },
          { name: 'REST APIs', category: 'Backend', difficulty: 3 }
        ],
        estimatedHours: 100,
        difficulty: 'Intermediate'
      },
      {
        _id: 'fullstack',
        name: 'Full-Stack Development',
        description: 'Master both frontend and backend development',
        technologies: [
          { name: 'React', category: 'Frontend', difficulty: 4 },
          { name: 'Node.js', category: 'Backend', difficulty: 3 },
          { name: 'MongoDB', category: 'Backend', difficulty: 3 },
          { name: 'TypeScript', category: 'Frontend', difficulty: 3 }
        ],
        estimatedHours: 200,
        difficulty: 'Advanced'
      }
    ],
    'data-engineer': [
      {
        _id: 'business-intelligence',
        name: 'Data Visualization Tools',
        description: 'Create compelling data visualizations and interactive dashboards',
        technologies: [
          { name: 'Power BI', category: 'Data Visualization', difficulty: 2 },
          { name: 'Excel', category: 'Data Analysis', difficulty: 2 }
        ],
        estimatedHours: 80,
        difficulty: 'Beginner'
      },
      {
        _id: 'data-analysis',
        name: 'Data Analysis',
        description: 'Extract insights and patterns from data using statistical methods',
        technologies: [
          { name: 'Python', category: 'Data Analysis', difficulty: 3 },
          { name: 'Pandas', category: 'Data Analysis', difficulty: 3 },
          { name: 'SQL', category: 'Data Analysis', difficulty: 3 },
          { name: 'NumPy', category: 'Data Analysis', difficulty: 3 }
        ],
        estimatedHours: 150,
        difficulty: 'Advanced'
      },
      {
        _id: 'cloud-version-control',
        name: 'Cloud Engineering & Version Control',
        description: 'Master cloud infrastructure, containerization, and collaborative development workflows',
        technologies: [
          { name: 'AWS', category: 'Cloud', difficulty: 4 },
          { name: 'Docker', category: 'DevOps', difficulty: 3 },
          { name: 'Git/GitHub', category: 'Version Control', difficulty: 2 },
          { name: 'Kubernetes', category: 'DevOps', difficulty: 4 },
          { name: 'Terraform', category: 'Infrastructure', difficulty: 4 }
        ],
        estimatedHours: 180,
        difficulty: 'Advanced'
      }
    ],
    'mobile-dev': [
      {
        _id: 'ios',
        name: 'iOS Development',
        description: 'Create native iOS applications with Swift',
        technologies: [
          { name: 'Swift', category: 'iOS', difficulty: 3 },
          { name: 'SwiftUI', category: 'iOS', difficulty: 3 },
          { name: 'Xcode', category: 'iOS', difficulty: 2 },
          { name: 'Core Data', category: 'iOS', difficulty: 3 }
        ],
        estimatedHours: 140,
        difficulty: 'Intermediate'
      },
      {
        _id: 'android',
        name: 'Android Development',
        description: 'Build Android apps with Kotlin and modern tools',
        technologies: [
          { name: 'Kotlin', category: 'Android', difficulty: 3 },
          { name: 'Android Studio', category: 'Android', difficulty: 2 },
          { name: 'Jetpack Compose', category: 'Android', difficulty: 3 },
          { name: 'Room', category: 'Android', difficulty: 3 }
        ],
        estimatedHours: 130,
        difficulty: 'Intermediate'
      },
      {
        _id: 'cross-platform',
        name: 'Cross-Platform Development',
        description: 'Develop apps for multiple platforms with React Native',
        technologies: [
          { name: 'React Native', category: 'Cross-Platform', difficulty: 3 },
          { name: 'Expo', category: 'Cross-Platform', difficulty: 2 }
        ],
        estimatedHours: 120,
        difficulty: 'Intermediate'
      }
    ],
    'cloud-architect': [
      {
        _id: 'aws',
        name: 'AWS Solutions',
        description: 'Design and deploy scalable solutions on Amazon Web Services',
        technologies: [
          { name: 'AWS', category: 'Cloud', difficulty: 4 },
          { name: 'EC2', category: 'AWS', difficulty: 3 },
          { name: 'S3', category: 'AWS', difficulty: 2 },
          { name: 'Lambda', category: 'AWS', difficulty: 3 },
          { name: 'CloudFormation', category: 'AWS', difficulty: 4 }
        ],
        estimatedHours: 160,
        difficulty: 'Advanced'
      },
      {
        _id: 'azure',
        name: 'Azure Cloud',
        description: 'Build cloud solutions with Microsoft Azure',
        technologies: [
          { name: 'Azure VMs', category: 'Azure', difficulty: 3 },
          { name: 'Azure Functions', category: 'Azure', difficulty: 3 },
          { name: 'ARM Templates', category: 'Azure', difficulty: 4 }
        ],
        estimatedHours: 150,
        difficulty: 'Advanced'
      },
      {
        _id: 'devops',
        name: 'DevOps Engineering',
        description: 'Implement CI/CD pipelines and infrastructure automation',
        technologies: [
          { name: 'Docker', category: 'DevOps', difficulty: 3 },
          { name: 'Kubernetes', category: 'DevOps', difficulty: 4 },
          { name: 'Jenkins', category: 'DevOps', difficulty: 3 },
          { name: 'Terraform', category: 'Infrastructure', difficulty: 4 }
        ],
        estimatedHours: 140,
        difficulty: 'Advanced'
      }
    ]
  }

  return specializationsData[jobRoleId] || []
}