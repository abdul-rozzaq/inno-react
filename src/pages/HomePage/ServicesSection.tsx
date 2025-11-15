import React from "react";
import { type Service } from "../../services/types";
import { buildStrapiUrl } from "../../services/utils";

type Props = { services: Service[]; title: string; text?: string };

const ServicesSection: React.FC<Props> = ({ services, title, text }) => {
  return (
    <>
      <section className="service">
        <div className="container">
          <div className="service__item">
            <h2 className="about__start-title2 service__item-t">{title}</h2>
            {text ? <p className="about__start-text service__item-p">{text}</p> : null}
            <div className="service__item-box">
              {services?.map((s) => (
                <div className="service__item-block" key={`${s.id ?? s.title}`}>
                  <div className="service__item-box-2">
                    <h3 className="service__item-box-title">{s.title}</h3>
                    <p className="service__item-box-text">{s.description}</p>
                    <span className="service__item-box-icon"> </span>
                  </div>
                  <img
                    className="service__item-box-img"
                    src={s.image ? buildStrapiUrl(s.image.url) : "images/services-1.webp"}
                    alt={s.title}
                    height={360}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesSection;
