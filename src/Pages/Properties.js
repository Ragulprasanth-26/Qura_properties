import React, { useState } from "react";
import FooterBackground from "../Assets/images/footer-background-img.jpg";
import Logo from "../Assets/images/logo_light.svg";
import { Container, Button ,  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody} from "reactstrap";
import { Link, useLocation } from "react-router-dom";

const Properties = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [offcanvas, setOffCanvas] = useState(false);
  return (
    <React.Fragment>
      {/* 🔹 Offcanvas Menu */}
      <Offcanvas isOpen={offcanvas} toggle={() => setOffCanvas(false)} direction="end">
        <OffcanvasHeader toggle={() => setOffCanvas(false)}>
          <Link className="p-0" to="/"><img src={Logo} alt="logo" height="40" /></Link>
        </OffcanvasHeader>
        <OffcanvasBody>
          <ul className="list-unstyled d-flex flex-column gap-3">
            <li>
              <Link className={currentPath === "/" ? "active d-flex justify-content-between align-items-center" : "d-flex justify-content-between align-items-center"} to="/" onClick={() => setOffCanvas(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link className={currentPath === "/about" ? "active d-flex justify-content-between align-items-center" : "d-flex justify-content-between align-items-center"} to="/about" onClick={() => setOffCanvas(false)}>
                About
              </Link>
            </li>
            <li>
              <Link className={currentPath === "/properties" ? "active d-flex justify-content-between align-items-center" : "d-flex justify-content-between align-items-center"} to="/properties" onClick={() => setOffCanvas(false)}>
                Properties
              </Link>
            </li>
            <li>
              <Link className={currentPath === "/contact" ? "active d-flex justify-content-between align-items-center" : "d-flex justify-content-between align-items-center"} to="/contact" onClick={() => setOffCanvas(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </OffcanvasBody>
      </Offcanvas>
      {/* Header */}
       <header>
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              {/* Logo */}
              <Link className="p-0" to="/"><img src={Logo} alt="logo" /></Link>

              {/* Desktop Nav */}
              <ul className="d-none d-lg-flex align-items-center gap-4 m-0">
                <li><Link className={currentPath === "/" ? "active" : ""} to="/">Home</Link></li>
                <li><Link className={currentPath === "/about" ? "active" : ""} to="/about">About</Link></li>
                <li><Link className={currentPath === "/properties" ? "active" : ""} to="/properties">Properties</Link></li>
                <li><Link className={currentPath === "/contact" ? "active" : ""} to="/contact">Contact</Link></li>
              </ul>

              {/* Right Side */}
              <ul className="d-flex align-items-center gap-3 m-0">
                {/* Add Property → text on desktop, + icon on mobile */}
                <li className="d-none d-lg-block"><Button className="add-header-btn">Add Property</Button></li>
                <li className="d-lg-none"><Button className="add-header-btn-circle"><i className="bi bi-plus"></i></Button></li>

                {/* User */}
                <li><Button className="add-header-btn-circle"><i className="bi bi-person-circle"></i></Button></li>

                {/* Hamburger / Close */}
                <li className="d-lg-none">
                  <Button className="add-header-btn-circle" onClick={() => setOffCanvas(!offcanvas)}>
                    <i className={`bi ${offcanvas ? "bi-x" : "bi-list"}`}></i>
                  </Button>
                </li>
              </ul>
            </div>
          </Container>
        </header>

           {/* breadcrumb section */}
      <section class="breadcrump-section">
        <div class="overlay"></div>
        <div class="container-fluid h-100 d-flex align-items-center">
          <div class="breadcrumb-content px-5">
            <ul class="breadcrumb mb-0">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <span class="mx-2">{'>'}</span>
              </li>
              <li>Our Properties</li>
            </ul>
          </div>
        </div>
      </section>

      {/* footer section */}
      <section
        className="footer"
        style={{ backgroundImage: `url(${FooterBackground})` }}
      >
        <div className="footer-overlay"></div>
        <div className="container footer-top row gx-5">
          {/* Column 1 - Logo + About */}
          <div className="col-lg-3 col-md-6 mb-4 footer-widget">
            <img src={Logo} alt="logo" className="footer-logo mb-3" />
            <p className="footer-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="social-icons d-flex gap-3">
              <a href="#">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="col-lg-3 col-md-6 mb-4 footer-widget">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links list-unstyled">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about">About us</a>
              </li>
              <li>
                <a href="/properties">Our Properties</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Newsletter */}
          <div className="col-lg-3 col-md-6 mb-4 footer-widget">
            <h5 className="footer-title">Newsletter</h5>
            <p className="footer-text">
              Subscribe to our newsletter to get the latest updates.
            </p>
            <form className="newsletter-form d-flex">
              <input
                type="email"
                placeholder="Your email"
                className="form-control me-2"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>

          {/* Column 4 - Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4 footer-widget">
            <h5 className="footer-title">Contact Info</h5>
            <ul className="footer-contact list-unstyled">
              <li>
                <i className="bi bi-geo-alt"></i> 123 Main Street, New York, USA
              </li>
              <li>
                <i className="bi bi-telephone"></i> +1 234 567 890
              </li>
              <li>
                <i className="bi bi-envelope"></i> info@example.com
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section>
        <div className="footer-bottom text-center">
          <p>2025 © All right reserved by Qads Digital Marketing</p>
        </div>
      </section>
    </React.Fragment>
  );
};

export default Properties;
