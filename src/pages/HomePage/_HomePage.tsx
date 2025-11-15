import AboutSection from "./AboutSection";
import FeaturesSection from "./FeaturesSection";
import ServicesSection from "./ServicesSection";
import OffersSection from "./OffersSection";
import CommentsSection from "./CommentsSection";
import { useHomePage } from "../../services/hooks";
import HeroSection from "./HeroSection";

const HomePage = () => {
  const { loading, error, data } = useHomePage();

  if (error) {
    return <div style={{ color: "red" }}>Failed to load: {error}</div>;
  }

  if (loading || !data) {
    return <div>Loading...</div>;
  }

  const homePage = data.homePage;

  return (
    <>
      <HeroSection
        title={homePage.HeroSection.Header.title}
        subtitle={homePage.HeroSection.Header.subtitle}
        videoLink={homePage.HeroSection.video_link}
        image={homePage.HeroSection.image}
      />
      <AboutSection
        title={homePage.AboutSection.Header.title}
        subtitle={homePage.AboutSection.Header.subtitle}
        text={homePage.AboutSection.text}
        image={homePage.AboutSection.image}
        skills={homePage.AboutSection.Skills}
      />
      <FeaturesSection
        features={homePage.FeaturesSection.Features}
        title={homePage.FeaturesSection.Header.title}
        subtitle={homePage.FeaturesSection.Header.subtitle}
        text={homePage.FeaturesSection.text}
      />
      <ServicesSection
        services={homePage.ServicesSection.Items}
        title={homePage.ServicesSection.Header.title}
        text={homePage.ServicesSection.Header.subtitle}
      />
      <OffersSection
        pricing={homePage.OffersSection.Items}
        badge="PRICING"
        title={homePage.OffersSection.Header.title}
        toggleLeft={homePage.OffersSection.toggle_left}
        toggleRight={homePage.OffersSection.toggle_right}
      />
      <CommentsSection
        testimonials={homePage.TestimonialsSection.Items}
        title={homePage.TestimonialsSection.Header.title}
        text={homePage.TestimonialsSection.Header.subtitle}
      />
    </>
  );
};

export default HomePage;
