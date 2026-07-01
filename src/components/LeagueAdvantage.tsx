interface Advantage {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

const advantages: Advantage[] = [
  {
    title: "NATIONAL RECOGNITION",
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: "FAIR JUDGING",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "CAREER OPS",
    description:
      '"Bridge the gap between arena victories and top-tier tech placements."',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "HIGH - ENERGY ECO",
    description:
      '"Join a nationwide community of elite innovators and robotics athletes."',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M13 10V3L4 14h7v7l9-11h-7z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    ),
  },
];

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: string;
  isTop?: boolean;
}

const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Player Name", score: "508754", isTop: true },
  { rank: 2, name: "Player Name", score: "22000" },
  { rank: 3, name: "Player Name", score: "20030" },
  { rank: 4, name: "Player Name", score: "19500" },
  { rank: 5, name: "Player Name", score: "15040" },
];

const LeagueAdvantage: React.FC = () => {
  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <span className="text-bot-red text-sm font-bold tracking-widest font-header">
            WHY REGISTER?
          </span>
          <h2 className="text-4xl font-header font-black mt-2 mb-12 uppercase">
            THE LEAGUE ADVANTAGE
          </h2>
          <div className="space-y-10">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex gap-6">
                <div className="text-bot-red shrink-0">{advantage.icon}</div>
                <div>
                  <h4 className="font-header font-black text-xl mb-1 uppercase">
                    {advantage.title}
                  </h4>
                  {advantage.description && (
                    <p className="text-sm text-gray-400">
                      {advantage.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          {/* Leaderboard Graphic UI */}
          <div className="w-full max-w-sm glass-card rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,242,255,0.1)]">
            <div className="bg-bot-cyan/10 p-4 border-b border-bot-cyan/20">
              <h5 className="font-header font-black text-center text-sm tracking-widest">
                LEADERBOARD
              </h5>
            </div>
            <div className="p-4 space-y-3">
              {leaderboard.map((entry) =>
                entry.isTop ? (
                  <div
                    key={entry.rank}
                    className="bg-bot-cyan/20 p-4 rounded-lg flex items-center gap-4 border border-bot-cyan/40"
                  >
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center font-bold">
                      {entry.rank}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{entry.name}</p>
                      <p className="text-bot-cyan font-black font-header">
                        {entry.score}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    key={entry.rank}
                    className="bg-white/5 p-2 rounded flex justify-between items-center text-xs px-4"
                  >
                    <span className="opacity-50">
                      {String(entry.rank).padStart(2, "0")}
                    </span>
                    <span>{entry.name}</span>
                    <span className="font-bold">{entry.score}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeagueAdvantage;
