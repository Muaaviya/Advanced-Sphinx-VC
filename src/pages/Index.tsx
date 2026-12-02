import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SeasonIndex from "@/components/SeasonIndex";
import CurationNotes from "@/components/CurationNotes";
import Membership from "@/components/Membership";
import GuestBook from "@/components/GuestBook";
import House from "@/components/House";
import Questions from "@/components/Questions";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-wine-deep">
      <Navigation />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <SeasonIndex />
        <CurationNotes />
        <Membership />
        <GuestBook />
        <House />
        <Questions />
        <Closing />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
