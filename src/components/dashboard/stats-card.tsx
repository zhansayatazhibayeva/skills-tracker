type StatsCardsProps = {
  totalSkills: number;
};

export default function StatsCards({ totalSkills }: StatsCardsProps) {
  const stats = [
    { label: "Total Skills", value: String(totalSkills) },
    { label: "Practice Sessions", value: "0" },
    { label: "Current Streak", value: "0 days" },
    { label: "Hours Practiced", value: "0h" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div key={item.label} className="rounded-2xl border p-5">
          <p className="text-sm text-gray-500">{item.label}</p>
          <p className="mt-2 text-2xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
