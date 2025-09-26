import React from 'react'
import Logo from "../Assets/images/logo_light.svg";
import FooterBackground from "../Assets/images/footer-background-img.jpg";
const Footer = () => {
  return (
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
                <a href="/home">Home</a>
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
  )
}

export default Footer