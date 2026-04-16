import Overview from "@/components/dashboard/overview";
import { requireUser } from "@/lib/auth";
import { db } from "@/db/index";
import { skills } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function DashboardPage() {
  const user = await requireUser();

  const data = await db
    .select()
    .from(skills)
    .where(eq(skills.userId, user.id))
    .orderBy(skills.createdAt);

  return <Overview skills={data} />;
}
