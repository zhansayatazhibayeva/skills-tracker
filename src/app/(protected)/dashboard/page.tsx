import Overview from "@/components/dashboard/overview";
import { db } from "@/db/index";
import { sessions, skills } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { desc, eq } from "drizzle-orm";

export default async function DashboardPage() {
  const user = await requireUser();

  const userSkills = await db
    .select()
    .from(skills)
    .where(eq(skills.userId, user.id))
    .orderBy(skills.createdAt);

  const userSessions = await db
    .select({
      id: sessions.id,
      activity: sessions.title,
      durationMinutes: sessions.durationMinutes,
      practicedAt: sessions.practicedAt,
      skill: skills.title,
    })
    .from(sessions)
    .innerJoin(skills, eq(sessions.skillId, skills.id))
    .where(eq(sessions.userId, user.id))
    .orderBy(desc(sessions.practicedAt));

  return <Overview skills={userSkills} userSessions={userSessions} />;
}
