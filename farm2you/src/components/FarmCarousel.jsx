import React, { useRef, useEffect } from "react";
import "./styles/FarmCarousel.css";

function FarmCarousel({ videos }) {
  const carouselRef = useRef();

  useEffect(() => {
    if (!carouselRef.current) return; // SAFETY CHECK

    let scrollPos = 0;
    const scrollWidth = carouselRef.current.scrollWidth / 2;
    const interval = setInterval(() => {
      if (!carouselRef.current) return; // SAFETY CHECK
      scrollPos += 1;
      if (scrollPos >= scrollWidth) scrollPos = 0;
      carouselRef.current.scrollLeft = scrollPos;
    }, 20);

    return () => clearInterval(interval);
  }, [videos]);

  return (
    <div>
      {/* Scrolling Clips Section */}
      <div className="scrolling-clips container my-4">
        <img
          src="https://img.freepik.com/premium-photo/indian-farmer-cotton-field_54391-2206.jpg?w=2000"
          alt="Farm 1"
          height="170"
          width="250"
        />
        <img
          src="https://tse2.mm.bing.net/th/id/OIP.7YKaVlg__cmUzRAFljPlKgHaGl?pid=Api&P=0&h=180"
          alt="Farm 2"
          height="170"
          width="250"
        />
        <img
          src="https://tse3.mm.bing.net/th/id/OIP.kL8rMIm71td4Rx4u5wspEgHaE8?pid=Api&P=0&h=180"
          alt="Farm 3"
          height="170"
          width="250"
        />
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.E95GrjMg3f6g8Qhhc1ap9AHaFj?pid=Api&P=0&h=180"
          alt="Farm 4"
          height="170"
          width="250"
        />
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.T7ic_EoKJCXygNavazH5zQHaFb?pid=Api&P=0&h=180"
          alt="Farm 5"
          width="170"
          height="200"
        />
      </div>

      {/* Video Carousel */}
      <div className="carousel-container" ref={carouselRef}>
        {videos.length > 0 &&
          [...videos, ...videos].map((video, idx) => (
            <video
              key={idx}
              src={video}
              autoPlay
              loop
              muted
              className="carousel-video"
            />
          ))}
      </div>
    </div>
  );
}

export default FarmCarousel;
