const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-bot-cyan font-black text-2xl font-header tracking-tighter italic">
            BOT<span className="text-white">LEAGUE</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-widest uppercase">
          <a className="hover:text-bot-cyan transition-colors" href="#">
            Events
          </a>
          <a className="hover:text-bot-cyan transition-colors" href="#">
            Programs
          </a>
          <a className="hover:text-bot-cyan transition-colors" href="#">
            Community
          </a>
          <a className="hover:text-bot-cyan transition-colors" href="#">
            Ranks
          </a>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-xs font-bold uppercase tracking-widest border border-white/20 px-6 py-2 rounded hover:bg-white/10 transition-all">
            Login
          </button>
          <button className="text-xs font-bold uppercase tracking-widest bg-bot-red text-white px-6 py-2 rounded hover:bg-red-600 transition-all">
            Register Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
