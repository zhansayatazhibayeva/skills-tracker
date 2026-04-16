const sessions = [
  { id: 1, skill: "English", activity: "Speaking practice", date: "Today" },
  {
    id: 2,
    skill: "React",
    activity: "Build Dashboard layout",
    date: "Yesterday",
  },
  {
    id: 3,
    skill: "UI design",
    activity: "Studied hierarchy",
    date: "2 days ago",
  },
];

export default function RecentSessions() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Recent Sessions</h2>
      <div className="mt-4 space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="flex items-center justify-between rounded-2xl border p-4"
          >
            <div>
              <p className="font-medium">{session.activity}</p>
              <p className="text-sm text-gray-500">{session.skill}</p>
            </div>
            <span className="text-sm text-gray-500">{session.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
