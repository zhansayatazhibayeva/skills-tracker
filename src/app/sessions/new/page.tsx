import { db } from "@/db/index";
import { skills } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { createSession } from "@/app/actions/session-actions";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function NewSessionPage() {
  const user = await requireUser();

  const userSkills = await db
    .select()
    .from(skills)
    .where(eq(skills.userId, user.id))
    .orderBy(skills.createdAt);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-3xl font-bold">Add Session</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Log a new practice session for one of your skills.
      </p>

      <form action={createSession} className="mt-8 space-y-5">
        <div className="space-y-2">
          <label htmlFor="skillId" className="text-sm font-medium">
            Skill
          </label>
          <select
            id="skillId"
            name="skillId"
            required
            className="w-full rounded-lg border px-3 py-2"
          >
            <option value="">Select a skill</option>
            {userSkills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.title}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium">
            Session title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="Solved loops problems"
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="durationMinutes" className="text-sm font-medium">
            Duration (minutes)
          </label>
          <input
            id="durationMinutes"
            name="durationMinutes"
            type="number"
            min="1"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="practicedAt" className="text-sm font-medium">
            Practice date
          </label>
          <input
            id="practicedAt"
            name="practicedAt"
            type="datetime-local"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="notes" className="text-sm font-medium">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            placeholder="What did you practice?"
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg border px-4 py-2 font-medium"
        >
          Save Session
        </button>
      </form>
    </div>
  );
}
