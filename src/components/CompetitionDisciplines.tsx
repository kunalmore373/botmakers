interface Discipline {
  name: string;
  imageUrl: string;
}

const disciplines: Discipline[] = [
  {
    name: "Robo Race",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtz3zjExrm4FfbT6jYUnPa-jY_Uui2eF1kT4Bc-14o-mJju52_nlsaIBYZ65sLwgdZ1_D4Ro3bqHp-iQns30cKMEX9hQGoZjUMr5dF4u3mn73EOPS4UkZvsLOGf1i4e8HOIt3qZUlt-0CL_izYJKxHOpkPY0sweSJZ7t0V6SEkBD6MT6Sg95WSbo92zW40EMLzOzDOapijzq5K08ACnYI28abfXl3-Sz5-0Xtehv4OzMJTR0L6NMA0Cjlu3Nau8lQ5gv_pSGpzCGNW",
  },
  {
    name: "Line Follower",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA185kxPoHk7Ap39mBSjDTm-_jJzgXeOezKDUfU1Ncs388HYbfndwA-3q9ZD4waZAn2x8cVLXyUfFef9H1MrTriNiFQdAC--N_63_hxNOFjlgMFC5Wny7pqL0gNxlUA2qBGdrL7YNxltpquhu0wE4f-wzGYvFHixH5UdEKDuBV3sd0Bxkm9mSX6BxOPo34boHxFr7Yys5vZmh_0YurxXslDovjiUHFKshk52LG4W1j4ddNmajcSygvuFxs-BRQr5I591y_b_IG7Qyvx",
  },
  {
    name: "RC Racing",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAcI__ueQUGVIY6q__WiiFpoX6e8O3yS5A0DZc97x0zvw2RcFcRgxFCEyQIFtfCkIItKlTCpFmFv4KzYtyOQyGMLtz7HGrdUcLT58DYsN5gulpKPW0sxydjnLRVeBYvn9TnMg4UCbtXCgAPb8ENs_JnREWURNYECLuIbQJ7g_q4zjz1f-Epjqp8sQr0cRnBNPHEZs6_TX3vbCq0zhnedNVpcI2HqW6cOZTeAcFfHvP1hru9bjE70ssWDtqwwIXOKqE4R1F9ejNGfwLm",
  },
  {
    name: "FPV Drone Racing & Aeromodelling",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGmIXX13JJtCprmWqVXyZJkYHTeqhJuI7IlSaC5g8vM_8HwFFWbUopSSn9RAcuLFbswLzRU9oZlO-i0ukPXwfpd74ReJw8WDCial9fFxhlKMXR1h5ykZHMVtoSUWa_d26zQV73ejcSL9h0OKfftYIHml9ObDgfGd02V2yPE2XDQzUC5VNv5--ZS6R1tS6cClqZNrbr2zIEzq2oKcwhnE5GFvQeI-XsLEm7pO1kOFv3YVdScQkRcv65BgiNK3vHVvJAEvlOvHtpaB_F",
  },
  {
    name: "Robo Hockey",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVLRHzQwTuOAbbWM7p4pEYAMnPGP-1jXTJz-Y0_smc0LzXhIzCZTGkyd7SWIzsoifhYfWNkrHuvw1Io2O-VFYEFwNxPmsS7Go9CDTEw2zrn55-GZuHDL2WqKBW8RUIFuG8fe__sfdh941fX8jU3CiAaHWJIhNUpBbnPwMQXfmmtC4rwzVBml_zJWBpXpDRKP1cm9vcS9bqfTRAI_nvFZf4YmK5qSrl1mE4tkS2X9PWl5wBbVphvCwMxF6nnR4RBFd9EXt2_RpqEDJb",
  },
  {
    name: "Robo War",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCX908vn0LsL-8uqSu4Eg5t4Z2daRknHJPsck-UcT7uQx69ePd4fknyf2NUJ8T5UWaiGq6fa2MRcP7e5Z8ZhSgdIAChcCa8Wq_3zU_eS2WaQLTNo8pw_cofXzbh3uZgzlY8QUYYHL3DNjKfejolGGoVOcfOw6j8MT6wM7TwW449d0XtdyTClmzlOxoNFZBIiravZKhT-34DAeqHCqezr6psxVbN2CazTzjWiTtbfFRfRqKBqPsXzCBcbF1-aXwJ-B_5H7lbWAc4DI9G",
  },
];

const CompetitionDisciplines: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-bot-dark border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <span className="text-bot-red text-sm font-bold tracking-widest font-header uppercase">
          Sports
        </span>
        <h2 className="text-3xl md:text-4xl font-header font-black mt-2 mb-12">
          COMPETITION DISCIPLINES
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {disciplines.map((discipline, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-video md:aspect-square"
            >
              <img
                alt={discipline.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src={discipline.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-4">
                <h4 className="font-header font-black text-sm">
                  {discipline.name}
                </h4>
              </div>
            </div>
          ))}

          {/* Graphic Tile */}
          <div className="hidden md:flex relative overflow-hidden rounded-lg aspect-square bg-white/5 border border-white/10 items-center justify-center p-4">
            <svg
              className="w-full h-full opacity-10 text-bot-cyan"
              viewBox="0 0 200 200"
            >
              <path
                d="M0 100h200M100 0v200"
                stroke="currentColor"
                strokeWidth="0.5"
              />
              <circle
                cx="100"
                cy="100"
                fill="none"
                r="50"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-px bg-bot-cyan/20 rotate-45"></div>
              <div className="w-full h-px bg-bot-cyan/20 -rotate-45"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitionDisciplines;
