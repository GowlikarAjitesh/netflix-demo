import { useRef } from "react";
import "./trendingNew.css";
import one from "../../assets/trending/movie_1.webp";
import two from "../../assets/trending/movie_2.webp";
import three from "../../assets/trending/movie_3.webp";
import four from "../../assets/trending/movie_4.webp";
import five from "../../assets/trending/movie_5.webp";
import six from "../../assets/trending/movie_6.webp";
import seven from "../../assets/trending/movie_7.webp";
import eight from "../../assets/trending/movie_8.webp";
import nine from "../../assets/trending/movie_9.webp";
import ten from "../../assets/trending/movie_10.webp";

export default function TrendingNew() {
  var trendingItems = [
    { title: "Movie 1", image: one },
    { title: "Movie 2", image: two },
    { title: "Movie 3", image: three },
    { title: "Movie 4", image: four },
    { title: "Movie 5", image: five },
    { title: "Movie 6", image: six },
    { title: "Movie 7", image: seven },
    { title: "Movie 8", image: eight },
    { title: "Movie 9", image: nine },
    { title: "Movie 10", image: ten },
  ];
  const containerRef = useRef(null);
  const scrollPos = useRef(0);

  const handleNextClick = () => {
    scrollPos.current += 80;

    containerRef.current.scrollTo({
      left: scrollPos.current,
      behavior: "smooth",
    });
  };

  const handlePrevClick = () => {
    scrollPos.current -= 80;
    if (scrollPos.current < 0) scrollPos.current = 0;

    containerRef.current.scrollTo({
      left: scrollPos.current,
      behavior: "smooth",
    });
  };
  return (
    <div className="trending-new-container">
      <h1>Trending Now</h1>
      <div className="trending-new-slider">
        <div className="arrow" >
          <svg
            viewBox="0 0 1024 1024"
            className="icon prev-arrow"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            onClick={handlePrevClick}
          >
            <path
              d="M256 120.768L306.432 64 768 512l-461.568 448L256 903.232 659.072 512z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="trending-new-card" ref={containerRef}>
          {trendingItems.map((item, index) => (
            <div className="trending-new-card-item" key={index}>
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>
        <div className="arrow" >
          <svg
            viewBox="0 0 1024 1024"
            className="icon next-arrow"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            onClick={handleNextClick}
          >
            <path
              d="M256 120.768L306.432 64 768 512l-461.568 448L256 903.232 659.072 512z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
