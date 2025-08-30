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
    const webDevRole = new JobRole({
      name: 'Web Development',
      description: 'Building modern web applications',
      specializations: [],
      icon: '💻'
    })
    await webDevRole.save()

    const dataAnalystRole = new JobRole({
      name: 'Data Analyst',
      description: 'Analyzing data to extract insights',
      specializations: [],
      icon: '📊'
    })
    await dataAnalystRole.save()

    // Create Specializations
    const frontendSpec = new Specialization({
      name: 'Frontend',
      jobRoleId: webDevRole._id,
      technologies: []
    })
    await frontendSpec.save()

    const backendSpec = new Specialization({
      name: 'Backend',
      jobRoleId: webDevRole._id,
      technologies: []
    })
    await backendSpec.save()

    const dataAnalysisSpec = new Specialization({
      name: 'Data Analysis',
      jobRoleId: dataAnalystRole._id,
      technologies: []
    })
    await dataAnalysisSpec.save()

    // Update job roles with specializations
    webDevRole.specializations = [frontendSpec._id, backendSpec._id]
    await webDevRole.save()

    dataAnalystRole.specializations = [dataAnalysisSpec._id]
    await dataAnalystRole.save()

    // Create Technologies
    const reactTech = new Technology({
      name: 'React',
      category: 'Frontend',
      difficulty: 4,
      modules: [],
      prerequisites: [],
      estimatedHours: 40
    })
    await reactTech.save()

    const nodeTech = new Technology({
      name: 'Node.js',
      category: 'Backend',
      difficulty: 3,
      modules: [],
      prerequisites: [],
      estimatedHours: 35
    })
    await nodeTech.save()

    const pythonTech = new Technology({
      name: 'Python for Data Analysis',
      category: 'Data Analysis',
      difficulty: 3,
      modules: [],
      prerequisites: [],
      estimatedHours: 45
    })
    await pythonTech.save()

    // Update specializations with technologies
    frontendSpec.technologies = [reactTech._id]
    await frontendSpec.save()

    backendSpec.technologies = [nodeTech._id]
    await backendSpec.save()

    dataAnalysisSpec.technologies = [pythonTech._id]
    await dataAnalysisSpec.save()

    // Create Sample Modules
    const reactModule = new Module({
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
    await reactModule.save()

    // Update technology with modules
    reactTech.modules = [reactModule._id]
    await reactTech.save()

    console.log('Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()