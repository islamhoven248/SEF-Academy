import React, { useEffect, useState, useRef } from "react";
import "./StatsSection.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useLocation } from "react-router-dom";


export default function StatsSection() {
  const stats = [
    { title: "Classes Complete", value: 1200 },
    { title: "Students Enrolled", value: 3500 },
    { title: "Certified Teachers", value: 85 },
    { title: "Foreign Followers", value: 4500 },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const DURATION = 2000; 
  const INTERVAL = 16;  
  const location = useLocation();

  useEffect(() => {
  if (location.pathname !== "/about") return;

  AOS.init({ duration: 3500, once: true });

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );

  sectionRef.current && observer.observe(sectionRef.current);

  return () => observer.disconnect();
}, [location.pathname]);


  useEffect(() => {
    if (!visible) return;

    stats.forEach((stat, i) => {
      let current = 0;
      const steps = DURATION / INTERVAL;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        current += increment;

        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }

        setCounts((prev) => {
          const updated = [...prev];
          updated[i] = Math.floor(current);
          return updated;
        });
      }, INTERVAL);
    });
  }, [visible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-row">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="stat-box"
            data-aos="fade-up"
            data-aos-delay={i * 200}
          >
            <h2 className="stat-number">{counts[i]}</h2>
            <p className="stat-title">{stat.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
