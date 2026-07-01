interface EventCardProps {
  title: string;
  date: string;
  location: string;
  category: string;
}

const EventCard: React.FC<EventCardProps> = ({
  title,
  date,
  location,
  category,
}) => (
  <div>
    <h4 className="font-bold mb-2">{title}</h4>
    <div className="grid grid-cols-3 text-[10px] text-gray-400 uppercase tracking-widest mb-4">
      <div>
        Date
        <br />
        <span className="text-white">{date}</span>
      </div>
      <div>
        Location
        <br />
        <span className="text-white">{location}</span>
      </div>
      <div>
        Category
        <br />
        <span className="text-white">{category}</span>
      </div>
    </div>
    <button className="w-full py-2 bg-bot-red/90 hover:bg-bot-red font-header text-xs font-bold rounded">
      REGISTER
    </button>
  </div>
);

interface PastResultProps {
  title: string;
  subtitle: string;
}

const PastResult: React.FC<PastResultProps> = ({ title, subtitle }) => (
  <div className="p-3 bg-white/5 rounded flex justify-between items-center border-l-2 border-bot-cyan">
    <div>
      <p className="font-bold text-sm">{title}</p>
      <p className="text-[10px] text-gray-400">{subtitle}</p>
    </div>
  </div>
);

const upcomingEvents: EventCardProps[] = [
  {
    title: "Event in Mumbai",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
  },
  {
    title: "Event in Delhi",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
  },
];

const pastResults: PastResultProps[] = [
  { title: "Bengaluru Regionals", subtitle: "Lorem Ipsum" },
  { title: "Bengaluru Regionals", subtitle: "Lorem Ipsum" },
  { title: "Bengaluru Regionals", subtitle: "Lorem Ipsum" },
];

const CompetitionsEvents: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-bot-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-header font-black mb-12 tracking-wider">
          COMPETITIONS &amp; EVENTS
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Now */}
          <div className="glass-card p-6 rounded-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-header text-bot-red font-bold">LIVE NOW</h3>
            </div>
            <div className="mb-4">
              <h4 className="font-bold text-lg">
                Bengaluru Regionals{" "}
                <span className="text-[10px] bg-bot-red px-2 py-0.5 rounded ml-2">
                  Ongoing
                </span>
              </h4>
              <p className="text-xs text-gray-400">Lorem Ipsum</p>
            </div>
            {/* Bracket Simulation */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-24 h-8 bg-white/10 rounded"></div>
                <div className="w-8 border-t-2 border-white/20"></div>
                <div className="w-24 h-8 bg-white/10 rounded"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-8 bg-white/10 rounded"></div>
                <div className="w-8 border-t-2 border-white/20"></div>
                <div className="w-24 h-8 bg-white/10 rounded"></div>
              </div>
            </div>
          </div>

          {/* Upcoming */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-header text-white font-bold mb-6">UPCOMING</h3>
            <div className="space-y-6">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className={
                    index < upcomingEvents.length - 1
                      ? "pb-6 border-b border-white/10"
                      : ""
                  }
                >
                  <EventCard {...event} />
                </div>
              ))}
            </div>
          </div>

          {/* Past Results */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-header text-white/60 font-bold mb-6">
              PAST RESULTS
            </h3>
            <div className="space-y-4">
              {pastResults.map((result, index) => (
                <PastResult key={index} {...result} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitionsEvents;
