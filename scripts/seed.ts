import connectToDatabase from '../src/lib/mongodb'
import { JobRole, Specialization, Technology, Module, LearningPath } from '../src/lib/models'

async function seedDatabase() {
  try {
    await connectToDatabase()
    console.log('Connected to database')

    // Clear existing data
    await JobRole.deleteMany({})
    await Specialization.deleteMany({})
    await Technology.deleteMany({})
    await Module.deleteMany({})
    await LearningPath.deleteMany({})

    // Create Job Roles
    console.log('Creating job roles...')
    const webDevRole = new JobRole({
      name: 'Web Development',
      description: 'Building modern web applications with cutting-edge technologies',
      specializations: [],
      icon: '💻'
    })
    await webDevRole.save()

    const dataEngineerRole = new JobRole({
      name: 'Data Engineer',
      description: 'Transforming data into actionable insights for business decisions',
      specializations: [],
      icon: '⚙️'
    })
    await dataEngineerRole.save()

    const mobileDevRole = new JobRole({
      name: 'Mobile Development',
      description: 'Creating innovative mobile applications for iOS and Android',
      specializations: [],
      icon: '📱'
    })
    await mobileDevRole.save()

    const cloudArchitectRole = new JobRole({
      name: 'Cloud Architecture',
      description: 'Designing scalable cloud solutions and infrastructure',
      specializations: [],
      icon: '☁️'
    })
    await cloudArchitectRole.save()

    // Create Specializations for Web Development
    console.log('Creating specializations...')
    const frontendSpec = new Specialization({
      name: 'Frontend Development',
      description: 'Create beautiful, responsive user interfaces with modern web technologies',
      jobRoleId: webDevRole._id,
      technologies: [],
      estimatedHours: 120,
      difficulty: 'Intermediate'
    })
    await frontendSpec.save()

    const backendSpec = new Specialization({
      name: 'Backend Development',
      description: 'Build robust server-side applications and APIs',
      jobRoleId: webDevRole._id,
      technologies: [],
      estimatedHours: 100,
      difficulty: 'Intermediate'
    })
    await backendSpec.save()

    const fullstackSpec = new Specialization({
      name: 'Full-Stack Development',
      description: 'Master both frontend and backend development',
      jobRoleId: webDevRole._id,
      technologies: [],
      estimatedHours: 200,
      difficulty: 'Advanced'
    })
    await fullstackSpec.save()

    // Create Specializations for Data Engineer
    const businessIntelligenceSpec = new Specialization({
      name: 'Data Visualization Tools',
      description: 'Create compelling data visualizations and interactive dashboards',
      jobRoleId: dataEngineerRole._id,
      technologies: [],
      estimatedHours: 80,
      difficulty: 'Beginner'
    })
    await businessIntelligenceSpec.save()

    const dataAnalysisSpec = new Specialization({
      name: 'Data Analysis',
      description: 'Extract insights and patterns from data using statistical methods',
      jobRoleId: dataEngineerRole._id,
      technologies: [],
      estimatedHours: 150,
      difficulty: 'Advanced'
    })
    await dataAnalysisSpec.save()

    const cloudVersionControlSpec = new Specialization({
      name: 'Cloud Engineering & Version Control',
      description: 'Master cloud infrastructure, containerization, and collaborative development workflows',
      jobRoleId: dataEngineerRole._id,
      technologies: [],
      estimatedHours: 180,
      difficulty: 'Advanced'
    })
    await cloudVersionControlSpec.save()

    // Create Specializations for Mobile Development
    const iosSpec = new Specialization({
      name: 'iOS Development',
      description: 'Create native iOS applications with Swift',
      jobRoleId: mobileDevRole._id,
      technologies: [],
      estimatedHours: 140,
      difficulty: 'Intermediate'
    })
    await iosSpec.save()

    const androidSpec = new Specialization({
      name: 'Android Development',
      description: 'Build Android apps with Kotlin and modern tools',
      jobRoleId: mobileDevRole._id,
      technologies: [],
      estimatedHours: 130,
      difficulty: 'Intermediate'
    })
    await androidSpec.save()

    const crossPlatformSpec = new Specialization({
      name: 'Cross-Platform Development',
      description: 'Develop apps for multiple platforms with React Native',
      jobRoleId: mobileDevRole._id,
      technologies: [],
      estimatedHours: 120,
      difficulty: 'Intermediate'
    })
    await crossPlatformSpec.save()

    // Create Specializations for Cloud Architecture
    const awsSpec = new Specialization({
      name: 'AWS Solutions',
      description: 'Design and deploy scalable solutions on Amazon Web Services',
      jobRoleId: cloudArchitectRole._id,
      technologies: [],
      estimatedHours: 160,
      difficulty: 'Advanced'
    })
    await awsSpec.save()

    const azureSpec = new Specialization({
      name: 'Azure Cloud',
      description: 'Build cloud solutions with Microsoft Azure',
      jobRoleId: cloudArchitectRole._id,
      technologies: [],
      estimatedHours: 150,
      difficulty: 'Advanced'
    })
    await azureSpec.save()

    const devopsSpec = new Specialization({
      name: 'DevOps Engineering',
      description: 'Implement CI/CD pipelines and infrastructure automation',
      jobRoleId: cloudArchitectRole._id,
      technologies: [],
      estimatedHours: 140,
      difficulty: 'Advanced'
    })
    await devopsSpec.save()

    // Update job roles with specializations
    webDevRole.specializations = [frontendSpec._id, backendSpec._id, fullstackSpec._id]
    await webDevRole.save()

    dataEngineerRole.specializations = [businessIntelligenceSpec._id, dataAnalysisSpec._id, cloudVersionControlSpec._id]
    await dataEngineerRole.save()

    mobileDevRole.specializations = [iosSpec._id, androidSpec._id, crossPlatformSpec._id]
    await mobileDevRole.save()

    cloudArchitectRole.specializations = [awsSpec._id, azureSpec._id, devopsSpec._id]
    await cloudArchitectRole.save()

    // Create Technologies
    console.log('Creating technologies...')
    const reactTech = new Technology({
      name: 'React',
      category: 'Frontend',
      difficulty: 4,
      description: 'Build interactive user interfaces with React',
      modules: [],
      prerequisites: [],
      estimatedHours: 40
    })
    await reactTech.save()

    const typescriptTech = new Technology({
      name: 'TypeScript',
      category: 'Frontend',
      difficulty: 3,
      description: 'Add type safety to JavaScript applications',
      modules: [],
      prerequisites: ['JavaScript'],
      estimatedHours: 25
    })
    await typescriptTech.save()

    const tailwindTech = new Technology({
      name: 'Tailwind CSS',
      category: 'Frontend',
      difficulty: 2,
      description: 'Utility-first CSS framework for rapid UI development',
      modules: [],
      prerequisites: ['CSS'],
      estimatedHours: 15
    })
    await tailwindTech.save()

    const nextjsTech = new Technology({
      name: 'Next.js',
      category: 'Frontend',
      difficulty: 4,
      description: 'React framework for production web applications',
      modules: [],
      prerequisites: ['React'],
      estimatedHours: 35
    })
    await nextjsTech.save()

    const nodejsTech = new Technology({
      name: 'Node.js',
      category: 'Backend',
      difficulty: 3,
      description: 'JavaScript runtime for server-side development',
      modules: [],
      prerequisites: ['JavaScript'],
      estimatedHours: 35
    })
    await nodejsTech.save()

    const expressTech = new Technology({
      name: 'Express',
      category: 'Backend',
      difficulty: 3,
      description: 'Fast, unopinionated web framework for Node.js',
      modules: [],
      prerequisites: ['Node.js'],
      estimatedHours: 20
    })
    await expressTech.save()

    const mongodbTech = new Technology({
      name: 'MongoDB',
      category: 'Backend',
      difficulty: 3,
      description: 'NoSQL database for modern applications',
      modules: [],
      prerequisites: [],
      estimatedHours: 30
    })
    await mongodbTech.save()

    const restApiTech = new Technology({
      name: 'REST APIs',
      category: 'Backend',
      difficulty: 3,
      description: 'Design and implement RESTful web services',
      modules: [],
      prerequisites: ['HTTP'],
      estimatedHours: 25
    })
    await restApiTech.save()

    // Data Engineering Technologies
    const powerBITech = new Technology({
      name: 'Power BI',
      category: 'Data Visualization',
      difficulty: 2,
      description: 'Business intelligence and data visualization tool',
      modules: [],
      prerequisites: [],
      estimatedHours: 20
    })
    await powerBITech.save()

    const excelTech = new Technology({
      name: 'Excel',
      category: 'Data Analysis',
      difficulty: 2,
      description: 'Advanced Excel for data analysis and reporting',
      modules: [],
      prerequisites: [],
      estimatedHours: 15
    })
    await excelTech.save()

    const pythonTech = new Technology({
      name: 'Python',
      category: 'Data Analysis',
      difficulty: 3,
      description: 'Programming language for data science and analysis',
      modules: [],
      prerequisites: [],
      estimatedHours: 45
    })
    await pythonTech.save()

    const pandasTech = new Technology({
      name: 'Pandas',
      category: 'Data Analysis',
      difficulty: 3,
      description: 'Data manipulation and analysis library for Python',
      modules: [],
      prerequisites: ['Python'],
      estimatedHours: 25
    })
    await pandasTech.save()

    const sqlTech = new Technology({
      name: 'SQL',
      category: 'Data Analysis',
      difficulty: 3,
      description: 'Structured Query Language for database management',
      modules: [],
      prerequisites: [],
      estimatedHours: 30
    })
    await sqlTech.save()

    const numpyTech = new Technology({
      name: 'NumPy',
      category: 'Data Analysis',
      difficulty: 3,
      description: 'Fundamental package for scientific computing with Python',
      modules: [],
      prerequisites: ['Python'],
      estimatedHours: 20
    })
    await numpyTech.save()

    const awsTech = new Technology({
      name: 'AWS',
      category: 'Cloud',
      difficulty: 4,
      description: 'Amazon Web Services cloud platform',
      modules: [],
      prerequisites: [],
      estimatedHours: 60
    })
    await awsTech.save()

    const dockerTech = new Technology({
      name: 'Docker',
      category: 'DevOps',
      difficulty: 3,
      description: 'Containerization platform for application deployment',
      modules: [],
      prerequisites: [],
      estimatedHours: 25
    })
    await dockerTech.save()

    const gitTech = new Technology({
      name: 'Git/GitHub',
      category: 'Version Control',
      difficulty: 2,
      description: 'Version control system and collaboration platform',
      modules: [],
      prerequisites: [],
      estimatedHours: 15
    })
    await gitTech.save()

    const kubernetesTech = new Technology({
      name: 'Kubernetes',
      category: 'DevOps',
      difficulty: 4,
      description: 'Container orchestration platform',
      modules: [],
      prerequisites: ['Docker'],
      estimatedHours: 40
    })
    await kubernetesTech.save()

    const terraformTech = new Technology({
      name: 'Terraform',
      category: 'Infrastructure',
      difficulty: 4,
      description: 'Infrastructure as Code tool',
      modules: [],
      prerequisites: [],
      estimatedHours: 35
    })
    await terraformTech.save()

    // Mobile Development Technologies
    const swiftTech = new Technology({
      name: 'Swift',
      category: 'iOS',
      difficulty: 3,
      description: 'Programming language for iOS and macOS development',
      modules: [],
      prerequisites: [],
      estimatedHours: 50
    })
    await swiftTech.save()

    const swiftUITech = new Technology({
      name: 'SwiftUI',
      category: 'iOS',
      difficulty: 3,
      description: 'Declarative UI framework for iOS development',
      modules: [],
      prerequisites: ['Swift'],
      estimatedHours: 30
    })
    await swiftUITech.save()

    const xcodeTech = new Technology({
      name: 'Xcode',
      category: 'iOS',
      difficulty: 2,
      description: 'Integrated development environment for iOS',
      modules: [],
      prerequisites: [],
      estimatedHours: 20
    })
    await xcodeTech.save()

    const coreDataTech = new Technology({
      name: 'Core Data',
      category: 'iOS',
      difficulty: 3,
      description: 'Framework for data persistence in iOS apps',
      modules: [],
      prerequisites: ['Swift'],
      estimatedHours: 25
    })
    await coreDataTech.save()

    const kotlinTech = new Technology({
      name: 'Kotlin',
      category: 'Android',
      difficulty: 3,
      description: 'Modern programming language for Android development',
      modules: [],
      prerequisites: [],
      estimatedHours: 45
    })
    await kotlinTech.save()

    const androidStudioTech = new Technology({
      name: 'Android Studio',
      category: 'Android',
      difficulty: 2,
      description: 'Official IDE for Android development',
      modules: [],
      prerequisites: [],
      estimatedHours: 20
    })
    await androidStudioTech.save()

    const jetpackComposeTech = new Technology({
      name: 'Jetpack Compose',
      category: 'Android',
      difficulty: 3,
      description: 'Modern toolkit for building native Android UI',
      modules: [],
      prerequisites: ['Kotlin'],
      estimatedHours: 30
    })
    await jetpackComposeTech.save()

    const roomTech = new Technology({
      name: 'Room',
      category: 'Android',
      difficulty: 3,
      description: 'SQLite object mapping library for Android',
      modules: [],
      prerequisites: ['Kotlin'],
      estimatedHours: 20
    })
    await roomTech.save()

    const reactNativeTech = new Technology({
      name: 'React Native',
      category: 'Cross-Platform',
      difficulty: 3,
      description: 'Framework for building native apps with React',
      modules: [],
      prerequisites: ['React', 'JavaScript'],
      estimatedHours: 40
    })
    await reactNativeTech.save()

    const expoTech = new Technology({
      name: 'Expo',
      category: 'Cross-Platform',
      difficulty: 2,
      description: 'Platform for building React Native apps',
      modules: [],
      prerequisites: ['React Native'],
      estimatedHours: 15
    })
    await expoTech.save()

    // Cloud Architecture Technologies
    const ec2Tech = new Technology({
      name: 'EC2',
      category: 'AWS',
      difficulty: 3,
      description: 'Elastic Compute Cloud - virtual servers in the cloud',
      modules: [],
      prerequisites: ['AWS'],
      estimatedHours: 25
    })
    await ec2Tech.save()

    const s3Tech = new Technology({
      name: 'S3',
      category: 'AWS',
      difficulty: 2,
      description: 'Simple Storage Service - object storage service',
      modules: [],
      prerequisites: ['AWS'],
      estimatedHours: 15
    })
    await s3Tech.save()

    const lambdaTech = new Technology({
      name: 'Lambda',
      category: 'AWS',
      difficulty: 3,
      description: 'Serverless compute service',
      modules: [],
      prerequisites: ['AWS'],
      estimatedHours: 30
    })
    await lambdaTech.save()

    const cloudFormationTech = new Technology({
      name: 'CloudFormation',
      category: 'AWS',
      difficulty: 4,
      description: 'Infrastructure as Code service for AWS',
      modules: [],
      prerequisites: ['AWS'],
      estimatedHours: 35
    })
    await cloudFormationTech.save()

    const azureVMsTech = new Technology({
      name: 'Azure VMs',
      category: 'Azure',
      difficulty: 3,
      description: 'Virtual machines in Microsoft Azure',
      modules: [],
      prerequisites: ['Azure'],
      estimatedHours: 25
    })
    await azureVMsTech.save()

    const azureFunctionsTech = new Technology({
      name: 'Azure Functions',
      category: 'Azure',
      difficulty: 3,
      description: 'Serverless compute service in Azure',
      modules: [],
      prerequisites: ['Azure'],
      estimatedHours: 30
    })
    await azureFunctionsTech.save()

    const armTemplatesTech = new Technology({
      name: 'ARM Templates',
      category: 'Azure',
      difficulty: 4,
      description: 'Infrastructure as Code for Azure resources',
      modules: [],
      prerequisites: ['Azure'],
      estimatedHours: 35
    })
    await armTemplatesTech.save()

    const jenkinsTech = new Technology({
      name: 'Jenkins',
      category: 'DevOps',
      difficulty: 3,
      description: 'Open source automation server for CI/CD',
      modules: [],
      prerequisites: [],
      estimatedHours: 30
    })
    await jenkinsTech.save()

    // Update specializations with technologies
    console.log('Updating specializations with technologies...')
    frontendSpec.technologies = [reactTech._id, typescriptTech._id, tailwindTech._id, nextjsTech._id]
    await frontendSpec.save()

    backendSpec.technologies = [nodejsTech._id, expressTech._id, mongodbTech._id, restApiTech._id]
    await backendSpec.save()

    fullstackSpec.technologies = [reactTech._id, nodejsTech._id, mongodbTech._id, typescriptTech._id]
    await fullstackSpec.save()

    businessIntelligenceSpec.technologies = [powerBITech._id, excelTech._id]
    await businessIntelligenceSpec.save()

    dataAnalysisSpec.technologies = [pythonTech._id, pandasTech._id, sqlTech._id, numpyTech._id]
    await dataAnalysisSpec.save()

    cloudVersionControlSpec.technologies = [awsTech._id, dockerTech._id, gitTech._id, kubernetesTech._id, terraformTech._id]
    await cloudVersionControlSpec.save()

    iosSpec.technologies = [swiftTech._id, swiftUITech._id, xcodeTech._id, coreDataTech._id]
    await iosSpec.save()

    androidSpec.technologies = [kotlinTech._id, androidStudioTech._id, jetpackComposeTech._id, roomTech._id]
    await androidSpec.save()

    crossPlatformSpec.technologies = [reactNativeTech._id, expoTech._id]
    await crossPlatformSpec.save()

    awsSpec.technologies = [awsTech._id, ec2Tech._id, s3Tech._id, lambdaTech._id, cloudFormationTech._id]
    await awsSpec.save()

    azureSpec.technologies = [azureVMsTech._id, azureFunctionsTech._id, armTemplatesTech._id]
    await azureSpec.save()

    devopsSpec.technologies = [dockerTech._id, kubernetesTech._id, jenkinsTech._id, terraformTech._id]
    await devopsSpec.save()

    // Create Sample Modules for React
    console.log('Creating sample modules...')
    const reactBasicsModule = new Module({
      title: 'React Components & Props',
      technologyId: reactTech._id,
      level: 'Beginner',
      order: 1,
      content: {
        theory: 'React components are the building blocks of React applications. Props (short for properties) allow you to pass data from parent components to child components.',
        resources: [
          {
            type: 'link',
            title: 'React Official Documentation',
            url: 'https://react.dev/learn'
          }
        ]
      },
      practiceSession: {
        instructions: 'Create a functional component that displays a greeting message using props.',
        starterCode: 'function Greeting() {\n  // Your code here\n}',
        expectedOutput: 'Displays "Hello, World!" when rendered',
        hints: ['Use the props parameter', 'Return JSX with the greeting'],
        solution: 'function Greeting(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}'
      },
      assessment: {
        questions: [
          {
            question: 'What are props in React?',
            options: [
              'Internal component state',
              'Data passed from parent to child components',
              'CSS styling properties',
              'Component lifecycle methods'
            ],
            correctAnswer: 1,
            explanation: 'Props are inputs passed to React components from their parent components.'
          }
        ],
        passingScore: 70,
        timeLimit: 600
      }
    })
    await reactBasicsModule.save()

    // Update technology with modules
    reactTech.modules = [reactBasicsModule._id]
    await reactTech.save()

    console.log('Database seeded successfully!')
    console.log('Created:')
    console.log('- 4 Job Roles')
    console.log('- 12 Specializations')
    console.log('- 35+ Technologies')
    console.log('- Sample modules and content')
    console.log('Seeding completed successfully!')
  } catch (error) {
    console.error('Error seeding database:', error)
    throw error
  }
}

seedDatabase()