import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import { Link, NavLink } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchId } from "../Redux/Slice/UserSlice";
import logo from "../assets/logo.png";
import './alls.css'

function Header() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [expanded, setExpanded] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();
    
    const id = value.trim();
    if (!/^\d{5}$/.test(id)) {
      alert("Enter Your Correct ID !");
      setValue("")

      return;
    }
    setExpanded(true);
    dispatch(setSearchId(id));
    navigate("/login");
  };

  return (
    <Navbar expand="lg" bg="black" variant="dark" className="d-flex justify-content-between nav-bar w-100 fixed-top ">
  <Container>
   <Navbar.Brand as={Link} to="/" className="brand">
  <img src={logo} alt="" className="brand-logo" />
  <h1 className="brand-title pacifico-font">SEF Academy</h1>
</Navbar.Brand>


    <Navbar.Toggle aria-controls="navbarScroll" />
    <Navbar.Collapse id="navbarScroll">
      <Nav className="my-2 my-lg-0 header">
    <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
    <Nav.Link as={NavLink} to="/about">About Us</Nav.Link>
    <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
  </Nav>

       <Form
      className={`d-flex ms-auto header-form ${expanded ? "active" : ""}`}
      onSubmit={handleSubmit}
      onMouseEnter={() => setExpanded(true)}  
      onMouseLeave={() => setExpanded(false)} 
    >
      <Form.Control
        type="search"
              value={value}
onChange={(e) => setValue(e.target.value)}

        placeholder="Enter Your ID"
        className="header-input me-2"
      />
      <Button className="header-btn" type="submit">
        Result
      </Button>
    </Form>
    </Navbar.Collapse>
  </Container>
</Navbar>

  );
}

export default Header;
