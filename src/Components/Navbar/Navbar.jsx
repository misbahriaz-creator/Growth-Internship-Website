import React from 'react'
import './Navbar.css'
import { IoMdCall } from "react-icons/io";
import { FaBarsStaggered } from "react-icons/fa6";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../Images/logo.webp'
import Button from 'react-bootstrap/Button';
export default function MyNavbar() {
  return (
    <div>
         <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary navbar">
      <Container>
        <Navbar.Brand ><img src={logo}/></Navbar.Brand>
        
        <Navbar.Toggle aria-controls="responsive-navbar-nav" className="custom-toggler"  >
            <FaBarsStaggered className="toggler-icon" />
</Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto menu">
            <Nav.Link >Home</Nav.Link>
            <Nav.Link >Case Studies</Nav.Link>
            <Nav.Link >Blog</Nav.Link>
            <Nav.Link >Contact</Nav.Link>
            
          </Nav>
          <Nav className='menu2side'>
            <Nav.Link><IoMdCall className='icon'/> +91 9049728900</Nav.Link>
            <Button variant="light">Get in touch</Button>

            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    </div>
  )
}
