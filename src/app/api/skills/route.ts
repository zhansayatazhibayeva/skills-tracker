import { NextResponse } from "next/server";
import { db } from "@/db/index";
import { skills } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const data = await db
      .select()
      .from(skills)
      .where(eq(skills.userId, user.id))
      .orderBy(skills.createdAt);

    return NextResponse.json({ skills: data });
  } catch (error) {
    console.error("GET /api/skills error:", error);
    return NextResponse.json(
      { message: "Failed to fetch skills" },
      { status: 500 },
    );
  }
}
export async function POST(req: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, level } = body;

    if (!title || !title.trim()) {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }

    if (!level) {
      return NextResponse.json(
        { message: "Level is required" },
        { status: 400 }
      );
    }

    const [newSkill] = await db
      .insert(skills)
      .values({
        userId: user.id,
        title: title.trim(),
        level,
        progress: 0,
      })
      .returning();

    return NextResponse.json({ skill: newSkill }, { status: 201 });
  } catch (error) {
    console.error("POST /api/skills error:", error);
    return NextResponse.json(
      { message: "Failed to create skill" },
      { status: 500 }
    );
  }
}