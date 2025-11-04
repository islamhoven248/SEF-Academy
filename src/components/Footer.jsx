import { FaHeart, FaFacebook, FaWhatsapp, FaPhone } from "react-icons/fa";
import { IoMdSend } from "react-icons/io";


import logo from "../assets/logo.png";
import { Col, Container, Row } from "react-bootstrap";
import { Nav } from "react-bootstrap";
import "./alls.css";
export default function Footer() {
  return (
    <Container className="footer-container px-5 py-5 ">
      <Row className="row1 d-flex justify-content-around align-content-start">
        <Col xs={3}>
        
          <h2 className="footer-headline" >About Us</h2  >
          <p className="pacifico-font">
            We Want to help bring talanted students and unique startups
            together.
          </p>
          
        </Col>
        <Col xs={3}>
          <h2 className="footer-headline" >Top Links</h2  >

          <ul className="list-unstyled ms-2">
            
            <li className="list-item">
              <a className="text-decoration-none text-reset" href="">
                Events
              </a>
            </li>
            <li className="list-item">
              <a className="text-decoration-none text-reset" href="">
                Reviews
              </a>
            </li>
            <li className="list-item">
              <a className="text-decoration-none text-reset" href="">
                Information
              </a>
            </li>
          </ul>
        </Col>
        <Col xs={3}>
          <h2 className="footer-headline" >Contact Us</h2  >

          <div className="footer-socials d-flex gap-3 ms-3 " style={{color:"#686215ff", fontSize:"1.2rem"}}>
            <Nav.Link href="https://facebook.com">
              <FaFacebook />
            </Nav.Link>
            <Nav.Link href="https://wa.me/2012={3}567890">
              <FaWhatsapp />
            </Nav.Link>
            <Nav.Link href="tel:+2012={3}567890">
              <FaPhone />
            </Nav.Link>
          </div>
          <div className="sub-input d-flex justify-content-center align-items-center mt-3" >
            <input
              type="email"
              placeholder="Enter your email"
              className="form-control custom-input" />
            <button className="btn d-flex justify-content-center align-items-center">
              <IoMdSend />
            </button>
          </div>
        </Col>
        <Col xs={3}>
        <img src={logo} alt="" className="brand-logo" />
          

          
        </Col>
      </Row>
      <Row className="row2">
        <hr className="line "></hr>

        <p
          className="footer-copy"
          style={{ fontSize: "0.8rem", marginTop: "10px" }}
        >
          Made with <FaHeart className="heart" style={{color:"#d1c410" , fontSize:"18px"}}/> by Islam Hoven
        </p>
        
      </Row>
    </Container>
  );
}
