import React, { useEffect } from "react";
import "./TeamSection.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { Col, Container, Row } from "react-bootstrap";
import Man1 from "../assets/man1.jpg"
import Man2 from "../assets/man2.jpg"
import Man3 from "../assets/man3.jpg"

const team = [
  {
    name: "Islam Zizo",
    role: "Research Scientist",
    location: "Stockholm, Sweden",
    image: Man1,
    quote:
      "I feel like I’ve gained a valuable skill set that looks great on my CV. You don’t have to change careers; you can make your current job better, more efficient, and make your life easier.",
  },
  {
    name: "Leen Zizo",
    role: "Systems and Applications Advisor",
    location: "London, England",
    image: Man2,
    quote:
      "I wasted quite a bit of time before learning about Codecademy. Anyone who would come up to me, I would direct them straight to Codecademy. Don’t waste any time on anyone else; just start there.",
  },
  {
    name: "Islam Hoven",
    role: "SOC Security Specialist",
    location: "Washington, DC – Baltimore",
    image: Man3,
    quote:
      "Codecademy played into the whole gamification aspect because of how user-friendly it is and the completion of courses and modules. Completing a module felt like an achievement.",
  },
];

export default function TeamSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <Container>
       <Row className="team-section text-center">
    <h2 className="team-title">Meet Our Team</h2>
    <p className="team-subtitle">
      Real people, real expertise, and a passion for excellence.
    </p>

  
    <Row className="team-grid gy-4">
      {team.map((member, i) => (
        <Col 
          className="team-card"
          key={i}
          data-aos="fade-up"
        >
          <img src={member.image} alt={member.name} className="team-img" />
          <div className="team-content">
            <p className="team-quote">{member.quote}</p>
            <h3 className="team-name">{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <p className="team-location">{member.location}</p>
          </div>
        </Col>
      ))}
    </Row>
  </Row>
    </Container>
  );
}
