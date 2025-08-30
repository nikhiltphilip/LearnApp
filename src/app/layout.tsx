import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TechLearn - Master Technology Skills Your Way',
  description: 'Choose your career path, learn through interactive practice sessions, and validate your skills with assessments. Start building your future today.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  )
}