import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Categories from "../components/home/Categories";
import ServicesPreview from "../components/home/ServicesPreview";
import OffersPreview from "../components/home/OffersPreview";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Categories />
      <ServicesPreview />
      <OffersPreview />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;