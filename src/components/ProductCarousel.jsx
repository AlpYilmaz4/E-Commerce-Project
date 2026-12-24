import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import slide1 from "../assets/Slides/slide-1.jpg";

const slides = [
  {
    id: 1,
    image: slide1,
    subtitle: "SUMMER 2020",
    title: "NEW COLLECTION",
    text: "We know how large objects will act, but things on a small scale.",
    button: "SHOP NOW",
  },
  {
    id: 2,
    image: slide1,
    subtitle: "SUMMER 2020",
    title: "NEW COLLECTION",
    text: "We know how large objects will act, but things on a small scale.",
    button: "SHOP NOW",
  },
  {
    id: 3,
    image: slide1,
    subtitle: "SUMMER 2020",
    title: "NEW COLLECTION",
    text: "We know how large objects will act, but things on a small scale.",
    button: "SHOP NOW",
  },
];

export default function ProductCarousel({ height = "h-[500px] md:h-[850px]" }) {
  return (
    <Swiper
      style={{
        "--swiper-navigation-color": "#fff",
        "--swiper-pagination-color": "#fff",
      }}
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      loop
      slidesPerView={1}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div
            className={`relative ${height} bg-cover bg-[70%_center] md:bg-center flex items-center justify-center md:justify-start`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="flex flex-col items-center md:items-start text-center md:text-left text-white px-10 md:px-24 max-w-[600px] gap-6">
              <h5 className="text-sm md:text-base font-bold">
                {slide.subtitle}
              </h5>
              <h1 className="text-4xl md:text-6xl font-bold">{slide.title}</h1>
              <p className="text-base md:text-xl">{slide.text}</p>
              <button className="bg-[#2DC071] hover:bg-[#25a35f] text-white font-bold text-sm md:text-base px-10 py-4 rounded-md">
                {slide.button}
              </button>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}