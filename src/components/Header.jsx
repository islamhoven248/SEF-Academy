import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, NavLink } from 'react-router-dom';
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSearchId } from "../Redux/Slice/UserSlice";
import { Spinner } from "react-bootstrap";



import logo from "../assets/logo.png";
import './alls.css';

function Header() {
  const [show, setShow] = useState(false);
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const handleSearch = (e) => {
    e.preventDefault();
    const id = value.trim();

    if (!/^\d{4,}$/.test(id)) {
      setResult("invalid");
      return;
    }

    setResult(null);
    setLoading(true);
    dispatch(setSearchId(id));


    setTimeout(() => {
      setLoading(false);
      setResult({
        name: "Student Name",
        course: "Full Stack",
        status: "Active",
      });
    }, 1000);
  };

  const handleClose = () => {
    setShow(false);
    setValue("");
    setResult(null);
  };

  return (
    <Navbar expand="lg" bg="black" variant="dark" className="fixed-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand">
          <img src={logo} alt="logo" className="brand-logo" />
          <h1 className="brand-title pacifico-font">SEF Academy</h1>
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="header me-auto">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About Us</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>
          <Nav.Link
              href="https://wa.me/201555177645"
              target="_blank"
              rel="noreferrer"
              style={{
                color:"#d1c410", marginRight:"35px", fontSize:"18px"
              }}
            >
              <i className="fas fa-phone-alt"></i>
                +201555177645
                </Nav.Link>
          <Button className="header-btn" onClick={() => setShow(true)}>
            Result
          </Button>

          <Modal show={show} onHide={handleClose} centered className="gold-modal">
            <Modal.Header closeButton />
            <Modal.Body>
              {!loading && !result && (
                <Form onSubmit={handleSearch}>
                  <Form.Label className="gold-label">ID Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your ID"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="gold-input"
                  />

                  <Button type="submit" className="header-btn w-100 mt-3">
                    Search
                  </Button>
                </Form>
              )}
              {loading && (
                <div className="text-center py-5">
                  <Spinner
                    animation="border"
                    role="status"
                    style={{ color: "#d1c410" }}
                  />
                </div>
              )}

              {result === "invalid" && (
                <p className="error-text mt-2">Invalid ID format</p>
              )}

              {result && result !== "invalid" && !loading && (
                <div className="result-card">
                  <p><span>Name:</span> {result.name}</p>
                  <p><span>Course:</span> {result.course}</p>
                  <p><span>Status:</span> {result.status}</p>
                </div>
              )}


            </Modal.Body>
          </Modal>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
