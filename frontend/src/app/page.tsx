import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import LimitedSeats from "@/components/sections/LimitedSeats";
import WhyChoose from "@/components/sections/WhyChoose";
import WorkshopDetails from "@/components/sections/WorkshopDetails";
import LearningOutcomes from "@/components/sections/LearningOutcomes";
import CurriculumTimeline from "@/components/sections/CurriculumTimeline";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import RegistrationForm from "@/components/sections/RegistrationForm";
import RobotAssistant from "@/components/sections/RobotAssistant";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-main relative scroll-smooth">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <LimitedSeats />
        <WhyChoose />
        <WorkshopDetails />
        <LearningOutcomes />
        <CurriculumTimeline />
        <ProjectsShowcase />
        <Testimonials />
        <FAQ />
        <RegistrationForm />
      </main>
      <RobotAssistant />
      <Footer />
    </div>
  );
}
