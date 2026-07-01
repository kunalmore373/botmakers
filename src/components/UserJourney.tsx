interface Step {
  icon: React.ReactNode;
  stepNumber: number;
  title: string;
}

const steps: Step[] = [
  {
    stepNumber: 1,
    title: "BUILD YOUR\nTEAM",
    icon: (
      <svg className="w-10 h-10 text-bot-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    stepNumber: 2,
    title: "COMPETE ACROSS\nINDIA",
    icon: (
      <svg className="w-10 h-10 text-bot-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    stepNumber: 3,
    title: "EARN NATIONAL\nRANKING & VALUE",
    icon: (
      <svg className="w-10 h-10 text-bot-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    stepNumber: 4,
    title: "JOIN THE\nLEAGUE",
    icon: (
      <svg className="w-10 h-10 text-bot-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

const UserJourney: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-bot-dark text-center">
      <div className="max-w-7xl mx-auto">
        <span className="text-bot-red text-sm font-bold tracking-widest font-header">
          USER JOURNEY
        </span>
        <h2 className="text-3xl md:text-4xl font-header font-black mt-2 mb-4">
          YOUR PATH TO THE LEAGUE
        </h2>
        <p className="text-gray-400 mb-16 max-w-lg mx-auto">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 border-t border-dashed border-white/20"></div>

          {steps.map((step) => (
            <div key={step.stepNumber} className="relative z-10 group">
              <div className="w-24 h-24 mx-auto rounded-full border-4 border-bot-cyan flex items-center justify-center bg-bot-dark mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,242,255,0.2)]">
                {step.icon}
              </div>
              <span className="text-bot-red text-[10px] font-bold font-header">
                STEP {step.stepNumber}
              </span>
              <h4 className="font-black text-sm font-header mt-1 whitespace-pre-line">
                {step.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserJourney;
