import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import { Specialization } from '@/lib/models'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase()

    // Find the specialization and populate its technologies
    const specialization = await Specialization.findById(params.id).populate({
      path: 'technologies',
      select: 'name category difficulty description prerequisites estimatedHours modules'
    })

    if (!specialization) {
      return NextResponse.json(
        { error: 'Specialization not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(specialization.technologies)
  } catch (error) {
    console.error('Error fetching technologies:', error)

    // Fallback mock data for development
    const mockTechnologies = getMockTechnologies(params.id)
    return NextResponse.json(mockTechnologies)
  }
}

// Mock data fallback function
function getMockTechnologies(specializationId: string) {
  const technologiesData: Record<string, any[]> = {
    'frontend': [
      {
        _id: 'react',
        name: 'React',
        category: 'Frontend',
        difficulty: 4,
        description: 'Build interactive user interfaces with React',
        prerequisites: [],
        estimatedHours: 40
      },
      {
        _id: 'typescript',
        name: 'TypeScript',
        category: 'Frontend',
        difficulty: 3,
        description: 'Add type safety to JavaScript applications',
        prerequisites: ['JavaScript'],
        estimatedHours: 25
      },
      {
        _id: 'tailwind',
        name: 'Tailwind CSS',
        category: 'Frontend',
        difficulty: 2,
        description: 'Utility-first CSS framework for rapid UI development',
        prerequisites: ['CSS'],
        estimatedHours: 15
      },
      {
        _id: 'nextjs',
        name: 'Next.js',
        category: 'Frontend',
        difficulty: 4,
        description: 'React framework for production web applications',
        prerequisites: ['React'],
        estimatedHours: 35
      }
    ],
    'backend': [
      {
        _id: 'nodejs',
        name: 'Node.js',
        category: 'Backend',
        difficulty: 3,
        description: 'JavaScript runtime for server-side development',
        prerequisites: ['JavaScript'],
        estimatedHours: 35
      },
      {
        _id: 'express',
        name: 'Express',
        category: 'Backend',
        difficulty: 3,
        description: 'Fast, unopinionated web framework for Node.js',
        prerequisites: ['Node.js'],
        estimatedHours: 20
      },
      {
        _id: 'mongodb',
        name: 'MongoDB',
        category: 'Backend',
        difficulty: 3,
        description: 'NoSQL database for modern applications',
        prerequisites: [],
        estimatedHours: 30
      },
      {
        _id: 'rest-api',
        name: 'REST APIs',
        category: 'Backend',
        difficulty: 3,
        description: 'Design and implement RESTful web services',
        prerequisites: ['HTTP'],
        estimatedHours: 25
      }
    ],
    'business-intelligence': [
      {
        _id: 'powerbi',
        name: 'Power BI',
        category: 'Data Visualization',
        difficulty: 2,
        description: 'Business intelligence and data visualization tool',
        prerequisites: [],
        estimatedHours: 20
      },
      {
        _id: 'excel',
        name: 'Excel',
        category: 'Data Analysis',
        difficulty: 2,
        description: 'Advanced Excel for data analysis and reporting',
        prerequisites: [],
        estimatedHours: 15
      }
    ],
    'data-analysis': [
      {
        _id: 'python',
        name: 'Python',
        category: 'Data Analysis',
        difficulty: 3,
        description: 'Programming language for data science and analysis',
        prerequisites: [],
        estimatedHours: 45
      },
      {
        _id: 'pandas',
        name: 'Pandas',
        category: 'Data Analysis',
        difficulty: 3,
        description: 'Data manipulation and analysis library for Python',
        prerequisites: ['Python'],
        estimatedHours: 25
      },
      {
        _id: 'sql',
        name: 'SQL',
        category: 'Data Analysis',
        difficulty: 3,
        description: 'Structured Query Language for database management',
        prerequisites: [],
        estimatedHours: 30
      },
      {
        _id: 'numpy',
        name: 'NumPy',
        category: 'Data Analysis',
        difficulty: 3,
        description: 'Fundamental package for scientific computing with Python',
        prerequisites: ['Python'],
        estimatedHours: 20
      }
    ],
    'ios': [
      {
        _id: 'swift',
        name: 'Swift',
        category: 'iOS',
        difficulty: 3,
        description: 'Programming language for iOS and macOS development',
        prerequisites: [],
        estimatedHours: 50
      },
      {
        _id: 'swiftui',
        name: 'SwiftUI',
        category: 'iOS',
        difficulty: 3,
        description: 'Declarative UI framework for iOS development',
        prerequisites: ['Swift'],
        estimatedHours: 30
      },
      {
        _id: 'xcode',
        name: 'Xcode',
        category: 'iOS',
        difficulty: 2,
        description: 'Integrated development environment for iOS',
        prerequisites: [],
        estimatedHours: 20
      },
      {
        _id: 'coredata',
        name: 'Core Data',
        category: 'iOS',
        difficulty: 3,
        description: 'Framework for data persistence in iOS apps',
        prerequisites: ['Swift'],
        estimatedHours: 25
      }
    ],
    'android': [
      {
        _id: 'kotlin',
        name: 'Kotlin',
        category: 'Android',
        difficulty: 3,
        description: 'Modern programming language for Android development',
        prerequisites: [],
        estimatedHours: 45
      },
      {
        _id: 'android-studio',
        name: 'Android Studio',
        category: 'Android',
        difficulty: 2,
        description: 'Official IDE for Android development',
        prerequisites: [],
        estimatedHours: 20
      },
      {
        _id: 'jetpack-compose',
        name: 'Jetpack Compose',
        category: 'Android',
        difficulty: 3,
        description: 'Modern toolkit for building native Android UI',
        prerequisites: ['Kotlin'],
        estimatedHours: 30
      },
      {
        _id: 'room',
        name: 'Room',
        category: 'Android',
        difficulty: 3,
        description: 'SQLite object mapping library for Android',
        prerequisites: ['Kotlin'],
        estimatedHours: 20
      }
    ],
    'aws': [
      {
        _id: 'aws-core',
        name: 'AWS',
        category: 'Cloud',
        difficulty: 4,
        description: 'Amazon Web Services cloud platform',
        prerequisites: [],
        estimatedHours: 60
      },
      {
        _id: 'ec2',
        name: 'EC2',
        category: 'AWS',
        difficulty: 3,
        description: 'Elastic Compute Cloud - virtual servers in the cloud',
        prerequisites: ['AWS'],
        estimatedHours: 25
      },
      {
        _id: 's3',
        name: 'S3',
        category: 'AWS',
        difficulty: 2,
        description: 'Simple Storage Service - object storage service',
        prerequisites: ['AWS'],
        estimatedHours: 15
      },
      {
        _id: 'lambda',
        name: 'Lambda',
        category: 'AWS',
        difficulty: 3,
        description: 'Serverless compute service',
        prerequisites: ['AWS'],
        estimatedHours: 30
      },
      {
        _id: 'cloudformation',
        name: 'CloudFormation',
        category: 'AWS',
        difficulty: 4,
        description: 'Infrastructure as Code service for AWS',
        prerequisites: ['AWS'],
        estimatedHours: 35
      }
    ]
  }

  return technologiesData[specializationId] || []
}