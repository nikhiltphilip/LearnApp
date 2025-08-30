# Agent Configuration - Tech Learning Platform

## Build & Test Commands
- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run lint` - Run ESLint checks
- `npm run seed` - Seed database with mock data
- No test framework configured - run `npm run lint` for code quality

## Code Style Guidelines

### TypeScript & React
- Use functional components with TypeScript interfaces
- Define prop interfaces for all components
- PascalCase for components/files, camelCase for variables/functions
- Prefer `const` over `let`, avoid `var`
- Strict TypeScript mode enabled

### Imports & Formatting
```typescript
// External libraries first
import React from 'react'
import Link from 'next/link'

// Internal imports with @/ alias
import { mockData } from '@/lib/mockData'
import type { User } from '@/types/user'
```

### Naming Conventions
- Pages: `page.tsx`, `layout.tsx`
- Components: `ComponentName.tsx`
- Models: `ModelName.ts`
- Utilities: `utilityName.ts`

### Error Handling
- Use try/catch for async operations
- Provide user-friendly error messages
- Handle loading states appropriately
- No console.log in production

### Database Models (Mongoose)
- TypeScript interfaces extending Document
- Include timestamps (`createdAt`, `updatedAt`)
- Proper schema validation
- Consistent naming conventions

### Styling (Tailwind CSS)
- Utility-first approach
- Responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Group related classes logically
- Consistent spacing scale