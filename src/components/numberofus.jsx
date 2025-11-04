import React, { useEffect, useState, useRef } from "react";
import "./StatsSection.css";
import AOS from "aos";
import "aos/dist/aos.css";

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

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); 
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    stats.forEach((stat, i) => {
  let start = 0;
  const end = stat.value;
  const duration = 1500; 
  const increment = Math.ceil(end / 200); 

  setTimeout(() => {
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCounts((prev) => {
        const newCounts = [...prev];
        newCounts[i] = start;
        return newCounts;
      });
    }, 10); 
  }, i * 300);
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
