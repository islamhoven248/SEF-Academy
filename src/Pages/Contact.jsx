import React from "react";
import "./ContactUs.css";
import img from '../assets/contact.jpg'
import { FaFacebookF, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { Col, Container, Row, Nav } from "react-bootstrap";

export default function ContactUs() {
  return (
    <div className="layoutt">
   <Container className="contact-section py-5 d-flex justify-content-center align-items-center">
  <Row className="contact-row w-100 d-flex align-items-start justify-content-between gy-5">
  <Col md={6} className="contact-column form-column" data-aos="fade-right">
          <h2 className="title mb-4 text-center ">Get in Touch</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        </Col>

        {/* Right: Social Media */}
        <Col md={6} className="contact-column social-column text-center" data-aos="fade-left">
          <h2 className="title mb-3">Connect With Us</h2>
        
          <img src={img} className="contact-img" alt="" />
          <p className="social-text mb-4">Follow us and stay connected</p>
          
          <div className="social-icons d-flex flex-column gap-3 align-items-center">
            <Nav.Link
              href="https://www.facebook.com/p/SEF-Academy-100088343374799/"
              target="_blank"
              rel="noreferrer"
              className="social-btn facebook"
            >
              <FaFacebookF /> Facebook
            </Nav.Link>

            <Nav.Link
              href="https://wa.me/201555177645"
              target="_blank"
              rel="noreferrer"
              className="social-btn whatsapp"
            >
              <FaWhatsapp /> WhatsApp
            </Nav.Link>

            <Nav.Link href="tel:+201555177645" className="social-btn phone">
              <FaPhoneAlt /> Call Us
            </Nav.Link>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
  );
}
