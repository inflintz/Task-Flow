import { type NextRequest, NextResponse } from "next/server"

const users: Map<string, any> = new Map()
let nextUserId = 1

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Check if user already exists
    const userExists = Array.from(users.values()).some((u) => u.email === email)
    if (userExists) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    // Create new user (in production, hash the password!)
    const userId = nextUserId++
    const user = {
      id: userId,
      name,
      email,
      password, // WARNING: Never store plain passwords in production!
      createdAt: new Date(),
    }

    users.set(userId.toString(), user)

    // Generate token (in production, use JWT)
    const token = `token_${userId}_${Date.now()}`

    return NextResponse.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
