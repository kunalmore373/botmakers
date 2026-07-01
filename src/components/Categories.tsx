interface Category {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  borderColor: string;
  hoverBg: string;
  iconColor: string;
}

const categories: Category[] = [
  {
    title: "MINI\nMAKERS",
    subtitle: "Where Creativity Meets Logic.",
    borderColor: "border-b-yellow-500",
    hoverBg: "hover:bg-yellow-500/10",
    iconColor: "text-yellow-500",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "JUNIOR\nINNOVATORS",
    subtitle: "Engineering & Strategy Fundamentals.",
    borderColor: "border-b-bot-cyan",
    hoverBg: "hover:bg-bot-cyan/10",
    iconColor: "text-bot-cyan",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "YOUNG\nENGINEERS",
    subtitle: "Advanced Wireless & Autonomous Control.",
    borderColor: "border-b-orange-500",
    hoverBg: "hover:bg-orange-500/10",
    iconColor: "text-orange-500",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    title: "ROBO\nMINDS",
    subtitle: "Elite Professional Sports & Robotics.",
    borderColor: "border-b-yellow-400",
    hoverBg: "hover:bg-yellow-400/10",
    iconColor: "text-yellow-400",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

const Categories: React.FC = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-header font-black mb-12 tracking-wider">
          CATEGORIES
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`glass-card p-8 rounded-xl border-b-4 ${category.borderColor} ${category.hoverBg} transition-colors group`}
            >
              <div className={`${category.iconColor} mb-4`}>
                {category.icon}
              </div>
              <h3 className="font-header font-black text-xl mb-2 whitespace-pre-line">
                {category.title}
              </h3>
              <p className="text-xs text-gray-400 mb-6">{category.subtitle}</p>
              <a
                className="text-bot-red text-[10px] font-black font-header group-hover:underline"
                href="#"
              >
                LEARN MORE →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
