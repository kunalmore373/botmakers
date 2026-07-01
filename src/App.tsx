import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CompetitionsEvents from "./components/CompetitionsEvents";
import UserJourney from "./components/UserJourney";
import WhatIsBotLeague from "./components/WhatIsBotLeague";
import Categories from "./components/Categories";
import CompetitionDisciplines from "./components/CompetitionDisciplines";
import LeagueAdvantage from "./components/LeagueAdvantage";
import JoinEcosystem from "./components/JoinEcosystem";
import Sponsors from "./components/Sponsors";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <div className="circuit-bg">
      <Header />
      <HeroSection />
      <CompetitionsEvents />
      <UserJourney />
      <WhatIsBotLeague />
      <Categories />
      <CompetitionDisciplines />
      <LeagueAdvantage />
      <JoinEcosystem />
      <Sponsors />
      <Footer />
    </div>
  );
};

export default App;
