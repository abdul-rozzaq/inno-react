import React, { useEffect, useState } from "react";

import AboutSection from "./AboutSection";
import FeaturesSection from "./FeaturesSection";
import ServicesSection from "./ServicesSection";
import OffersSection from "./OffersSection";
import CommentsSection from "./CommentsSection";
import type { HomePageData } from "../../services/api";
import { fetchHomePage } from "../../services/api";
import HeroSection from "./HeroSection";

const HomePage = () => {
  const [data, setData] = useState<HomePageData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHomePage()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return <div style={{ color: "red" }}>Failed to load: {error}</div>;
  }

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <HeroSection
        title={data.header_title}
        subtitle={data.header_subtitle}
        videoLink={data.header_video_link}
        image={data.header_image || undefined}
      />
      <AboutSection
        title={data.about_title}
        subtitle={data.about_subtitle}
        text={data.about_text}
        image={data.about_image || "/images/about.webp"}
        skills={data.skills}
      />
      <FeaturesSection
        features={data.features}
        title={data.features_title}
        subtitle={data.features_subtitle}
        text={data.features_text}
      />
      <ServicesSection
        services={data.services}
        title={data.services_title}
        text={data.services_text}
      />
      <OffersSection
        pricing={data.pricing}
        badge={data.offers_badge}
        title={data.offers_title}
        toggleLeft={data.offers_toggle_left}
        toggleRight={data.offers_toggle_right}
      />
      <CommentsSection
        testimonials={data.testimonials}
        title={data.testimonials_title}
        text={data.testimonials_text}
      />
    </>
  );
};

export default HomePage;
