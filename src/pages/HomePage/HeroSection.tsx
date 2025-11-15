import React from "react";
import { buildStrapiUrl } from "../../services/utils";
import type { StrapiImage } from "../../services/types";

type Props = {
  title: string;
  subtitle: string;
  videoLink?: string | null;
  image?: StrapiImage | null;
};

const HeroSection: React.FC<Props> = ({ title, subtitle, videoLink, image }) => {
  return (
    <header className="hero">
      <div className="container">
        <div className="header__content">
          <div className="header__content-left">
            <h1 className="header__content-title">
              {title}
              {/* <span className="header__content-title-span">
                {title.includes("ideas") ? "ideas" : ""}
              </span>
              {title.includes("ideas") ? title.split("ideas")[1] : ""} */}
            </h1>
            <p className="header__content-text">{subtitle}</p>
            {videoLink ? (
              <div className="header__content-link">
                <span className="header__content-link-icon"> </span>
                <a className="header__content-link-video" href={videoLink}>
                  Watch Video
                </a>
              </div>
            ) : null}
          </div>
          <div className="header__content-right">
            <img
              className="header__content-right-img"
              src={image ? buildStrapiUrl(image.url) : "./images/header__img.webp"}
              alt="headerBg"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
