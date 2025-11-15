import React from "react";
import type { Pricing } from "../../services/types";

type Props = {
  pricing: Pricing[];
  badge: string;
  title: string;
  toggleLeft: string;
  toggleRight: string;
};

const OffersSection: React.FC<Props> = ({ pricing, badge, title, toggleLeft, toggleRight }) => {
  return (
    <>
      <section className="offers">
        <div className="container">
          <div className="offers__item">
            <p className="offers__item-text">{badge}</p>
            <h2 className="offers__item-title">{title}</h2>
            <div className="offers__item-box">
              <input className="offers__item-box-input" type="text" placeholder={toggleLeft} />
              <a className="offers__item-box-btn" href="#!">
                {toggleRight}
              </a>
            </div>
            <div className="offers__item-plan">
              {pricing?.map((p) => (
                <div className="offers__item-obj" key={`${p.id ?? p.title}`}>
                  <h2 className="offers__item-obj-title">{p.title}</h2>
                  <p className="offers__item-obj-price">{p.price}</p>
                  <p className="offers__item-obj-time">{p.period}</p>
                  <p className="offers__item-obj-memory">{p.disk_space}</p>
                  <p className="offers__item-obj-support">{p.support}</p>
                  <p className="offers__item-obj-domain">{p.domains}</p>
                  <p className="offers__item-obj-license">{p.license}</p>
                  <a className="offers__item-obj-btn" href="#!">
                    Purchase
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

export default OffersSection;
