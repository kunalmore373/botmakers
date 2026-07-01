interface Sponsor {
  name: string;
  icon: React.ReactNode;
}

const sponsors: Sponsor[] = [
  {
    name: "NIT DELHI",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L1 21h22L12 2zm0 4.5L19.5 19h-15L12 6.5z" />
      </svg>
    ),
  },
  {
    name: "Indian Bit",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: "NIT Silchar",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3L1 21h22L12 3zm0 3.5l8 12.5H4l8-12.5z" />
      </svg>
    ),
  },
  {
    name: "Robo Company",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
      </svg>
    ),
  },
  {
    name: "IIT Bombay",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      </svg>
    ),
  },
  {
    name: "Robo Company",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.44c-.31.17-.69.17-1 0l-7.97-4.44c-.32-.17-.53-.5-.53-.88v-9c0-.38.21-.71.53-.88l7.97-4.44c.31-.17.69-.17 1 0l7.97 4.44c.32.17.53.5.53.88v9z" />
      </svg>
    ),
  },
];

const Sponsors: React.FC = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-header font-black mb-12 tracking-widest uppercase opacity-60">
          SPONSORS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8 items-center">
          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="flex items-center gap-4 grayscale hover:grayscale-0 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                {sponsor.icon}
              </div>
              <span className="font-header font-bold text-sm uppercase">
                {sponsor.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
