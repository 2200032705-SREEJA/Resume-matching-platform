import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword, generateId, createToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name, role } = body;

    if (!email || !password || !name) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check if user already exists
    const existing = await db.select().from(users).where(eq(users.email, email));
    if (existing.length > 0) {
      return Response.json({ error: "User already exists" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const userId = generateId();
    const newUser = {
      id: userId,
      email,
      password: hashedPassword,
      name,
      role: role || "job_seeker",
    };

    await db.insert(users).values(newUser);

    // Create token
    const token = await createToken({ userId, email, role: newUser.role });

    return Response.json({
      user: { id: userId, email, name, role: newUser.role },
      token,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return Response.json({ error: "Registration failed" }, { status: 500 });
  }
}
