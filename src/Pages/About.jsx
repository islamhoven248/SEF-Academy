import React, { useEffect, useRef, useState } from "react";
import "./about.css";
import { Container } from "react-bootstrap";
import Img1 from "../assets/banner1.jpg"
import Img2 from "../assets/banner2.jpg"
import Img3 from "../assets/banner3.jpg"

export default function About() {
  const banners = [
    { title: "Turn ambition into action", image: Img1 },
    { title: "Gain hands-on expertise", image: Img2},
    { title: "Transform your team", image: Img3 }
  ];

  const [xProgress, setXProgress] = useState(0);
  const [active, setActive] = useState(false);
  const containerRef = useRef(null);

  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && containerRef.current) {
        window.scrollTo({ top: containerRef.current.offsetTop, behavior: "smooth" });
        setTimeout(() => setActive(true), 400);
      } else {
        setActive(false);
      }
    }, { threshold: 0.3 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    if (!active) return;

    const containerWidth = containerRef.current?.clientWidth || window.innerWidth;
    const max = (banners.length - 1) * containerWidth;

    const handleWheel = (e) => {
      e.preventDefault();
      setXProgress((prev) => {
        let next = prev + e.deltaY;
        if (next <= 0 || next >= max) {
          setActive(false); 
          return Math.max(0, Math.min(next, max));
        }
        return next;
      });
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [active, banners.length]);

  return (
    <Container>
      <div className="scroll-wrapper" ref={containerRef}>
        <section className="horizontal-section">
          <div className="banner-track" style={{ transform: `translateX(-${xProgress}px)` }}>
            {banners.map((b, i) => (
              <div key={i} className="banner">
                <img src={b.image} alt={b.title} />
                <div className="overlay"><h2 className="carousel-title">{b.title}</h2></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
