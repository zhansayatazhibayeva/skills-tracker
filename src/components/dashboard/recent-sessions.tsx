type RecentSessionItem = {
  id: string;
  skill: string;
  activity: string;
  date: string;
};

type RecentSessionsProps = {
  sessions: RecentSessionItem[];
};

export default function RecentSessions({ sessions }: RecentSessionsProps) {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Recent Sessions</h2>

      {sessions.length === 0 ? (
        <p className="mt-4 text-sm text-gray-500">No sessions yet.</p>
      ) : (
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
      )}
    </div>
  );
}
