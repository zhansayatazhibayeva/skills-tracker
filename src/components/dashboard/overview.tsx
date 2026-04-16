import SkillCard from "@/components/dashboard/skill-card";
import StatsCards from "@/components/dashboard/stats-card";
import RecentSessions from "@/components/dashboard/recent-sessions";
import Link from "next/link";

type Skill = {
  id: string;
  title: string;
  level: string;
  progress: number;
};

type OverviewProps = {
  skills: Skill[];
};

export default function Overview({ skills }: OverviewProps) {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-gray-500">Dashboard</p>
          <h1 className="text-4xl font-bold tracking-tight">
            Skill Learning Tracker
          </h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Track your skills, practice sessions, and consistency.
          </p>
        </div>

        <Link
          href="/dashboard/skills/new"
          className="inline-flex rounded-lg border px-4 py-2 text-sm font-medium"
        >
          Add Skill
        </Link>
        <Link
          href="/sessions/new"
          className="rounded-lg border px-4 py-2 text-sm font-medium"
        >
          Add Session
        </Link>
      </section>

      <section className="mt-8">
        <StatsCards totalSkills={skills.length} />
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Your Skills</h2>
        </div>

        {skills.length === 0 ? (
          <p className="text-gray-500">No skills yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                title={skill.title}
                level={skill.level}
                progress={skill.progress}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <RecentSessions />
      </section>
    </main>
  );
}
