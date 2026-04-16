type SkillCardProps = {
  title: string;
  level: string;
  progress: number;
};

export default function SkillCard({ title, level, progress }: SkillCardProps) {
  return (
    <div className="rounded-2xl border p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-gray-500">{level}</p>
        </div>
        <span className="text-sm font-medium">{progress}%</span>
      </div>
      <div className="mt-4 h-2 w-full rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full bg-black"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
