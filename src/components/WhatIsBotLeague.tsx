interface Feature {
  number: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    number: "1.",
    title: "STRUCTURED EVENTS",
    description:
      '"From one-off events to a year-round competitive season."',
  },
  {
    number: "2.",
    title: "DIGITAL IDENTITY",
    description:
      '"Your professional robotics legacy, tracked and verified."',
  },
  {
    number: "3.",
    title: "NATIONAL RANKING",
    description:
      '"Benchmark your skills against the best engineers in India."',
  },
  {
    number: "4.",
    title: "CAREER PATHWAY",
    description:
      '"Turning arena victories into real-world industry opportunities."',
  },
];

const WhatIsBotLeague: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-black/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <h2 className="text-4xl font-header font-black mb-12">
            WHAT IS BOTLEAGUE?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {features.map((feature) => (
              <div key={feature.number}>
                <div className="text-bot-red font-black font-header text-xl mb-1">
                  {feature.number}
                </div>
                <h4 className="font-header font-black mb-2 text-lg">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 relative flex justify-center">
          {/* Illustrative graphic placeholder */}
          <div className="relative p-8 border border-white/10 glass-card rounded-2xl w-full max-w-sm aspect-square flex items-center justify-center">
            <svg
              className="w-32 h-32 text-bot-cyan opacity-40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-bot-cyan/20 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsBotLeague;
