import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id || session.user.id !== userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, description, imageUrl, projectUrl, tags } = body

    // Validate required fields
    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      )
    }

    const portfolioItem = await prisma.portfolioItem.create({
      data: {
        title,
        description,
        imageUrl: imageUrl || null,
        projectUrl: projectUrl || null,
        tags: tags || [],
        userId: userId,
      }
    })

    return NextResponse.json(portfolioItem, { status: 201 })
  } catch (error) {
    console.error("Error creating portfolio item:", error)
    return NextResponse.json(
      { error: "Failed to create portfolio item" },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params
    const portfolioItems = await prisma.portfolioItem.findMany({
      where: { userId: userId },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(portfolioItems)
  } catch (error) {
    console.error("Error fetching portfolio items:", error)
    return NextResponse.json(
      { error: "Failed to fetch portfolio items" },
      { status: 500 }
    )
  }
}
