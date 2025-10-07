// src/components/NewsSlider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./slider.css";
import Left from "../../assets/Images/left.svg";

const NewsSlider = () => {
  const items = [
    {
      image: "src/assets/Images/whale.webp",
      title: "Two Humpback males having sex",
      date: "March 1, 2024",
    },
    {
      image: "src/assets/Images/ice.webp",
      title: "Fracturing Antarctic glacier breaks 80 mph speed record",
      date: "March 1, 2024",
    },
    {
      image: "src/assets/Images/years.webp",
      title:
        "Severe drought hits countries across the western Mediterranean including parts of Spain and other regions of Italy",
      date: "March 1, 2024",
    },
    {
      image: "src/assets/Images/glacier.webp",
      title:
        "El Niño kickstarted the melting of Antarctica’s ‘Doomsday Glacier’ 80 years ago",
      date: "February 27, 2024",
    },
    {
      image: "src/assets/Images/glacier.webp",
      title:
        "El Niño kickstarted the melting of Antarctica’s ‘Doomsday Glacier’ 80 years ago",
      date: "February 27, 2024",
    },
    {
      image: "src/assets/Images/glacier.webp",
      title:
        "El Niño kickstarted the melting of Antarctica’s ‘Doomsday Glacier’ 80 years ago",
      date: "February 27, 2024",
    },
  ];

  return (
    <section className="news-section">
      <div className="slider-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="slider-title text-white fw-bold">News</h2>
          <div className="d-flex gap-2">
            <button className="swiper-button-prev-custom btn-light">
              <img className="left-slide" src={Left} alt="left" />
            </button>
            <button className="swiper-button-next-custom btn-light">
              <img className="right-slide" src={Left} alt="right" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {items.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="end">
              <div className="news-cardrounded">
                <img
                  src={item.image}
                  alt={item.title}
                  className="img-fluid rounded mb-3"
                />

                <h5 className=" text-white">{item.title}</h5>
              </div>
                <p className="text-secondary">{item.date}</p>
                </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default NewsSlider;
