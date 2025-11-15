import React from "react";
import { buildStrapiUrl } from "../../services/utils";
import type { StrapiImage, Skill } from "../../services/types";

type Props = {
  title: string;
  subtitle: string;
  text: string;
  image?: StrapiImage | null;
  skills?: Skill[];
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
                src={image ? buildStrapiUrl(image.url) : "./images/about.webp"}
                alt="about"
              />
              <div className="about__start-items">
                {skills?.map((skill) => (
                  <div className="about__start-values" key={skill.id}>
                    <div className="about__start-values-item">
                      <h3 className="about__start-values-title">{skill.title}</h3>
                      <p className="about__start-values-percent">{skill.percent}%</p>
                    </div>
                    <div className="about__start-values-show">
                      <div
                        className="about__start-values-show-in"
                        style={{ width: `${skill.percent}%` }}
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
