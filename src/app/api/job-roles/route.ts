import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import { JobRole } from '@/lib/models'

export async function GET() {
  try {
    await connectToDatabase()
    const jobRoles = await JobRole.find().populate('specializations')
    return NextResponse.json(jobRoles)
  } catch (error) {
    console.error('Error fetching job roles:', error)
    return NextResponse.json(
      { error: 'Failed to fetch job roles' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const body = await request.json()
    const jobRole = new JobRole(body)
    await jobRole.save()
    return NextResponse.json(jobRole, { status: 201 })
  } catch (error) {
    console.error('Error creating job role:', error)
    return NextResponse.json(
      { error: 'Failed to create job role' },
      { status: 500 }
    )
  }
}