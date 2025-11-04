
import { Carousel, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


import Img1 from "../assets/banner1.jpg";
import Img2 from "../assets/banner2.jpg";
import Img3 from "../assets/banner3.jpg";
import "./about.css";

export default function AboutCarousel({
  banners = undefined,
  interval = 2000,
  height = "100vh",
  pauseOnHover = false,
  controls = true,
  indicators = false,
}) {
  const navigate = useNavigate();

  const defaultBanners = [
    { title: "Turn ambition into action", image: Img1, cta: "Join Now" },
    { title: "Gain hands-on expertise", image: Img2, cta: "Learn More" },
    { title: "Transform your team", image: Img3, cta: "Get Started" },
  ];

  const items = Array.isArray(banners)  ? banners : defaultBanners;

  return (
    <Container className="about-carousel" style={{ height }}>
      <Carousel
        fade
        controls={controls}
        indicators={indicators}
        interval={interval}
        pause={pauseOnHover }
        slide
      >
        {items.map((b, idx) => (
          <Carousel.Item key={idx}>
            <img
              className="d-block w-100 about-carousel-img"
              src={b.image}
              alt={b.title}
              style={{ height }}
              loading="lazy"
            />
            <Carousel.Caption>
              <h2 className="carousel-title">{b.title}</h2>
             
             
                
                  <Button
                    variant="custom"
                    className="cta-btn mt-3"
                    onClick={() => navigate("/contact")}
                  >
                    {b.cta}
                  </Button>
               
           
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}
