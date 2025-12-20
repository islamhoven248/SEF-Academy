import { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/pagination";
import "./heros.css";
import { useNavigate } from "react-router-dom";

export default function Hero1() {
   const navigate = useNavigate();
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 100 });
  }, []);

  const sefLines = [
    { letter: "S", text: "tart your coding journey today!" },
    { letter: "E", text: "mpower yourself with tech skills!" },
    { letter: "F", text: "orge the future with innovation!" },
  ];

  const testat = [
    { feedback: "Amazing experience!", name: "Islam Hoven", role: "Student" },
    { feedback: "Learned so much!", name: "Islam Hoven", role: "Developer" },
    { feedback: "Highly recommended!", name: "Islam M.AbdElAziz", role: "Engineer" },
  ];

  return (
    <div className="heroup">
      <Container className="hero-container">
      
        <Row className="h-100 justify-content-between align-items-center  position-relative z-3">
          {/* العمود الشمال  */}
          <Col
        md={8}
        className="text-white hero-left"
      >
        <motion.div
      className="banner-motion"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
        >
      Welcome To{" "}
      <div className="type-wrapper">
      
        <TypeAnimation
          sequence={[
            "Software ",
            500,
            "Software Engineering ",
            500,
            "Software Engineering Future",
            500,
          ]}
          wrapper="span"
          speed={50}
          cursor={true}
          className="animated-gradient"
        />
      </div>
        </motion.div>
            <div className="mt-4 pado1">
              {sefLines.map((item, index) => (
                <motion.div
                  key={index}
                  className="d-flex align-items-center fs-4 mb-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 3 + index * 0.6 }}
                >
                  <span className="letter-card pacifico-font ">
                    {item.letter}
                  </span>
                  <span style={{color:"gold"}}>{item.text}</span>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="d-flex gap-3 mt-4 pado2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 3 + sefLines.length * 0.6 }}
            >
              <button className="primary-btn" onClick={() => navigate("/signup")}>Get Started</button>
              <button className="secondary-btn" onClick={() => navigate("/login")}>Explore</button>
            </motion.div>
          </Col>
      {/* العمود اليمين  */}
          <Col md={4} className="hero-right">
        <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop
      centeredSlides={true}
      spaceBetween={20}
      
        >
      {testat.map((t, idx) => (
        <SwiperSlide key={idx}>
          <Card className="testat-card h-100 shadow-sm">
            <Card.Body>
              <Card.Text className="quote-text pacifico-font">
                <span className="quote-sign f">"</span>
                <span className="feedback">{t.feedback}</span> 
                <span className="quote-sign l">"</span>
              </Card.Text>
            </Card.Body>
            <Card.Footer className="border-0 bg-transparent">
              <h6 className="mb-0 text-warning pacifico-font">{t.name}</h6>
              <small className="text-light pacifico-font">{t.role}</small>
            </Card.Footer>
          </Card>
        </SwiperSlide>
      ))}
        </Swiper>
      </Col>
        </Row>
      </Container>
    </div>
  );
}
