import React from "react";
import { buildAbsoluteUrl, type Skill } from "../../services/api";

type Props = {
  title: string;
  subtitle: string;
  text: string;
  image?: string | null;
  skills: Skill[];
};

const AboutSection: React.FC<Props> = ({ title, subtitle, text, image, skills }) => {
  return (
    <>
      <section className="about">
        <div className="container">
          <div className="about__start">
            <h1 className="about__start-title">{title}</h1>
            <h2 className="about__start-title2">{subtitle}</h2>
            <p className="about__start-text">{text}</p>
            <div className="about__start-statistic">
              <img
                className="about__start-statistic-img"
                src={image ? buildAbsoluteUrl(image) : "./images/about.webp"}
                alt="about"
              />
              <div className="about__start-items">
                {skills?.map((s) => (
                  <div className="about__start-values" key={`${s.id ?? s.title}`}>
                    <div className="about__start-values-item">
                      <h3 className="about__start-values-title">{s.title}</h3>
                      <p className="about__start-values-percent">{s.percent}%</p>
                    </div>
                    <div className="about__start-values-show">
                      <div
                        className="about__start-values-show-in"
                        style={{ width: `${s.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;
