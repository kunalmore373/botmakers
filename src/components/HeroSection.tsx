const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDa493zeHnOutDSMByyVSOUXnkZiHfO6Fna9tuUbS75b-fJczx3X0Y6IXUiPS4NwJgaS395E9f1vdhNLa7rIUl1HVfN7E21xdPm2ugxljAloP88_ON3R4CljTjEbfAKE2RN14hZkSUGAfK553GympuGL6EoY0wQHGH64a1Hpb8o5BFGG_awt86yGJrEhBY4SJ2DwBun1lpdNLLf1QO_p80YO5yEgG2Z6umZT__gD2806AYQjyMFpuZi7eWQw2v_t4sMgB_k1pLn4K70";

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Live Ticker */}
      <div className="absolute top-24 z-10 flex items-center gap-3 bg-black/40 px-4 py-1 rounded-full border border-bot-red/30">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bot-red opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-bot-red"></span>
        </span>
        <span className="text-[10px] font-header tracking-widest uppercase">
          <span className="text-bot-red font-bold">LIVE:</span> Episode 14 -
          Bengaluru Regionals
        </span>
        <a
          className="text-[10px] font-header text-bot-red underline font-bold tracking-widest"
          href="#"
        >
          WATCH LIVE
        </a>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="BotLeague Arena"
          className="w-full h-full object-cover opacity-60 object-top"
          src={HERO_IMAGE_URL}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bot-dark via-transparent to-bot-dark/80"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-header font-black leading-none mb-6 tracking-tight">
          INDIA'S ULTIMATE
          <br />
          ROBOTICS ARENA
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto font-light">
          Build.Compete.Rank. The National Ecosystem for Robotics Arena
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-10 py-4 bg-bot-red text-white font-header text-sm font-black rounded transition-transform hover:scale-105">
            CREATE ACCOUNT
          </button>
          <button className="w-full sm:w-auto px-10 py-4 border-2 border-white/30 text-white font-header text-sm font-black rounded hover:bg-white/10 transition-all">
            EXPLORE EVENTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
