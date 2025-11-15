import React from "react";
import { type Testimonial } from "../../services/types";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { buildStrapiUrl } from "../../services/utils";

type Props = { testimonials: Testimonial[]; title: string; text?: string };

const CommentsSection: React.FC<Props> = ({ testimonials, title, text }) => {
  return (
    <>
      <div className="section comment">
        <div className="container">
          <div className="comment__item">
            <h2 className="offers__item-title">{title}</h2>
            {text ? <p className="about__start-text">{text}</p> : null}
          </div>
          <Swiper
            pagination={true}
            modules={[Pagination]}
            slidesPerView={2}
            className="slide-container"
            spaceBetween={0}
          >
            {testimonials?.map((t, idx) => (
              <SwiperSlide className="slide-item" key={`${t.id ?? idx}`}>
                <div className="slide-item-top">
                  <div className="slide-comment">
                    <img className="comment-img" src="./images/comment.webp" alt="" />
                    <img className="comment-img" src="./images/comment.webp" alt="" />
                  </div>
                  <p className={"slide-text-left" + (idx % 2 ? " right-text" : "")}>{t.comment}</p>
                </div>
                <div className="slide-acc">
                  <img
                    src={t.avatar ? buildStrapiUrl(t.avatar.url) : "./images/profile.webp"}
                    alt={t.name}
                    width={90}
                    height={90}
                  />
                  <div className="slide-acc-dsc">
                    <p className="dsc-name">{t.name}</p>
                    <p className="dsc-prof">{t.position}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default CommentsSection;
