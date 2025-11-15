import React from "react";
import { type Feature } from "../../services/types";
import { buildStrapiUrl } from "../../services/utils";

type Props = { features: Feature[]; title: string; subtitle: string; text?: string };

const FeaturesSection: React.FC<Props> = ({ features, title, subtitle, text }) => {
  return (
    <>
      <section className="features">
        <div className="container">
          <div className="features__top">
            <h1 className="about__start-title">{title}</h1>
            <h2 className="about__start-title2">{subtitle}</h2>
            {text ? <p className="about__start-text">{text}</p> : null}
            <div className="features__items">
              {features?.map((f) => (
                <div className="features__items-block" key={`${f.id ?? f.title}`}>
                  <div className="features__items-block-ad">
                    <img
                      className="features__items-img"
                      src={f.image ? buildStrapiUrl(f.image.url) : "images/feature-1.webp"}
                      alt={f.title}
                      width={45}
                      height={45}
                    />
                  </div>
                  <h2 className="features__items-title">{f.title}</h2>
                  <p className="features__items-text">{f.description}</p>
                  <a className="features__items-btn" href="#!">
                    Read More
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;
