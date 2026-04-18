"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/index";
import { requireUser } from "@/lib/auth";
import { sessions, skills } from "@/db/schema";

export async function createSession(formData: FormData) {
  const user = await requireUser();

  const skillId = String(formData.get("skillId") || "");
  const title = String(formData.get("title") || "").trim();
  const notesRaw = String(formData.get("notes") || "").trim();
  const durationMinutes = Number(formData.get("durationMinutes"));
  const practicedAtRaw = String(formData.get("practicedAt") || "");

  if (!skillId) {
    throw new Error("Skill is required");
  }

  if (!title) {
    throw new Error("Title is required");
  }

  if (!Number.isFinite(durationMinutes) || durationMinutes <= 0) {
    throw new Error("Duration must be greater than 0");
  }

  if (!practicedAtRaw) {
    throw new Error("Practice date is required");
  }

  const [skill] = await db
    .select()
    .from(skills)
    .where(and(eq(skills.id, skillId), eq(skills.userId, user.id)))
    .limit(1);

  if (!skill) {
    throw new Error("Skill not found");
  }

  await db.insert(sessions).values({
    userId: user.id,
    skillId,
    title,
    notes: notesRaw || null,
    durationMinutes,
    practicedAt: new Date(practicedAtRaw),
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
