import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const tags = searchParams.get("tags")?.split(",").filter(Boolean)
    const budgetMin = searchParams.get("budgetMin")
    const budgetMax = searchParams.get("budgetMax")

    const where: any = {}
    
    if (status) {
      where.status = status
    } else {
      // Only show open jobs by default
      where.status = "OPEN"
    }

    if (tags && tags.length > 0) {
      where.tags = {
        hasSome: tags
      }
    }

    if (budgetMin || budgetMax) {
      where.budget = {}
      if (budgetMin) where.budget.gte = parseFloat(budgetMin)
      if (budgetMax) where.budget.lte = parseFloat(budgetMax)
    }

    const jobs = await prisma.job.findMany({
      where,
      include: {
        client: {
          select: {
            id: true,
            name: true,
            avatar: true,
            verificationStatus: true,
          }
        },
        proposals: {
          select: {
            id: true,
          }
        },
        _count: {
          select: {
            proposals: true,
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 50
    })

    return NextResponse.json(jobs)
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json(
      { error: "Failed to fetch jobs" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, description, budget, tags, deadline } = body

    // Validate required fields
    if (!title || !description || !budget || !tags) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Check if user is a client
    const user = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user || user.role !== "CLIENT") {
      return NextResponse.json(
        { error: "Only clients can post jobs" },
        { status: 403 }
      )
    }

    const job = await prisma.job.create({
      data: {
        title,
        description,
        budget: parseFloat(budget),
        tags: Array.isArray(tags) ? tags : [tags],
        deadline: deadline ? new Date(deadline) : null,
        clientId: session.user.id,
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            avatar: true,
            verificationStatus: true,
          }
        },
        _count: {
          select: {
            proposals: true,
          }
        }
      }
    })

    return NextResponse.json(job, { status: 201 })
  } catch (error) {
    console.error("Error creating job:", error)
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    )
  }
}
