# Tech Learning Platform

A comprehensive learning platform built with Next.js 14, MongoDB, and TypeScript.

## Features

- **Job Role Selection**: Choose from various career paths
- **Specialized Learning**: Technology-specific modules and assessments
- **Practice Sessions**: Interactive coding exercises
- **Progress Tracking**: Local storage-based progress monitoring
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB Atlas
- **State Management**: Redux Toolkit (planned)
- **Forms**: React Hook Form (planned)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.local` and update `MONGODB_URI` with your MongoDB Atlas connection string

4. Seed the database with sample data:
   ```bash
   npm run seed
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

The application uses the following MongoDB collections:

- **JobRoles**: Career paths (Web Development, Data Analyst, etc.)
- **Specializations**: Sub-categories within job roles
- **Technologies**: Specific technologies to learn
- **Modules**: Learning content with theory, practice, and assessments
- **LearningPaths**: Generated sequences of modules for users

## API Routes

- `GET /api/job-roles` - Fetch all job roles
- `POST /api/job-roles` - Create new job role
- `GET /api/job-roles/[id]/specializations` - Get specializations for a job role
- `GET /api/specializations/[id]/technologies` - Get technologies for a specialization
- `POST /api/learning-paths` - Generate learning path
- `GET /api/modules/[id]` - Get module details

## Development Roadmap

### Phase 1: Foundation ✅
- [x] Next.js 14 setup with TypeScript and Tailwind
- [x] MongoDB connection and Mongoose schemas
- [x] Static job roles page

### Phase 2: Content Integration (In Progress)
- [ ] Dynamic specialization routes
- [ ] Technology selection UI
- [ ] Module viewer with practice sessions
- [ ] Assessment system

### Phase 3: Polish & Optimization
- [ ] Progress tracking implementation
- [ ] Dashboard development
- [ ] Responsive design optimization
- [ ] Performance improvements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License