import React, { useState } from "react";
import {
  Container,
  Button,
  Col,
  Row,
  Input,
  Card,
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
} from "reactstrap";
import { Link, useLocation } from "react-router-dom";
import Select from "react-select";
import Slider from "react-slick";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";
// Images
import Banner from "../Assets/images/banner.png";
import Logo from "../Assets/images/logo_light.svg";
import HomeArt from "../Assets/images/home-shape.svg";
import Round from "../Assets/images/home-shape-1.svg";
import img1 from "../Assets/images/1.jpg";
import img2 from "../Assets/images/2.jpg";
import img3 from "../Assets/images/3.jpg";
import Who1 from "../Assets/images/who1.png";
import Person from "../Assets/images/person-icon.svg";
import Tick from "../Assets/images/tick-icon.svg";
import HomeShape2 from "../Assets/images/home-shape-2.svg";
import HomeShape3 from "../Assets/images/home-shape-3.svg";
import HomeBackground from "../Assets/images/home-background.jpg";
import FooterBackground from "../Assets/images/footer-background-img.jpg";
import GirlBanner from "../Assets/images/girl-banner.png";
import ContactBanner from "../Assets/images/banner-1.png";
import { useEffect } from "react";
import { useAuth } from "../Context/AuthenticateProvider";
import { CardBody } from "reactstrap";
const Home = () => {

  const navigate = useNavigate()
  const location = useLocation();
  const currentPath = location.pathname;
  const [offcanvas, setOffCanvas] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(
      `/properties?search=${encodeURIComponent(search)}&type=${selectedType}&category=${selectedCategory}`
    );
  };
  const { user } = useAuth(); // check login

  const [showAuthCard, setShowAuthCard] = useState(false);

  useEffect(() => {
    if (!user) {
      const timer = setTimeout(() => {
        setShowAuthCard(true); // show after 15 sec
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const [newList] = useState({
    transType: "sale",
    price: "13,500",
    name: "Triple Story House for Rent",
    siteLocation: "Karaikudi",
    beds: "3",
    baths: "4",
    sqft: "2500",
    images: [],
    propertyType: "Apartments",
  });
  const [selectedCategory, setSelectedCategory] = useState(""); // default: All

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: true,
    slidesToScroll: 1,
    slidesToShow: 5,
    // responsive: [
    //   { breakpoint: 1200, settings: { slidesToShow: 4 } },
    //   { breakpoint: 992, settings: { slidesToShow: 3 } },
    //   { breakpoint: 768, settings: { slidesToShow: 1 } }, // phones
    // ],
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const propertySlider = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
  };

  const categories = [
    {
      icon: <i className="bx bx-home-smile" style={{ fontSize: "60px" }}></i>,
      title: "Villa",
      listings: "3 Listings",
    },
    {
      icon: (
        <i className="bx bxs-building-house" style={{ fontSize: "60px" }}></i>
      ),
      title: "Apartments",
      listings: "4 Listings",
    },
    {
      icon: <i className="bx bx-buildings" style={{ fontSize: "60px" }}></i>,
      title: "Commercial",
      listings: "3 Listings",
    },
    {
      icon: (
        <i className="bx bx-briefcase-alt-2" style={{ fontSize: "60px" }}></i>
      ),
      title: "Office",
      listings: "1 Listings",
    },
    {
      icon: <i className="bx bx-restaurant" style={{ fontSize: "60px" }}></i>,
      title: "Restaurant",
      listings: "2 Listings",
    },
    {
      icon: <i className="bx bx-cabinet" style={{ fontSize: "60px" }}></i>,
      title: "Cottage",
      listings: "5 Listings",
    },
  ];

  return (
    <React.Fragment>
      {/* 🔹 Offcanvas Menu */}
      <Offcanvas
        isOpen={offcanvas}
        toggle={() => setOffCanvas(false)}
        direction="end"
      >
        <OffcanvasHeader toggle={() => setOffCanvas(false)}>
          <Link className="p-0" to="/">
            <img src={Logo} alt="logo" height="40" />
          </Link>
        </OffcanvasHeader>
        <OffcanvasBody>
          <ul className="list-unstyled d-flex flex-column gap-3">
            <li>
              <Link
                className={
                  currentPath === "/"
                    ? "active d-flex justify-content-between align-items-center"
                    : "d-flex justify-content-between align-items-center"
                }
                to="/"
                onClick={() => setOffCanvas(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={
                  currentPath === "/about"
                    ? "active d-flex justify-content-between align-items-center"
                    : "d-flex justify-content-between align-items-center"
                }
                to="/about"
                onClick={() => setOffCanvas(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className={
                  currentPath === "/properties"
                    ? "active d-flex justify-content-between align-items-center"
                    : "d-flex justify-content-between align-items-center"
                }
                to="/properties"
                onClick={() => setOffCanvas(false)}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                className={
                  currentPath === "/contact"
                    ? "active d-flex justify-content-between align-items-center"
                    : "d-flex justify-content-between align-items-center"
                }
                to="/contact"
                onClick={() => setOffCanvas(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </OffcanvasBody>
      </Offcanvas>
      {showAuthCard && !user && (
        <div
          className="auth-card-wrapper"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.6)", // semi-transparent overlay
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            backdropFilter: "blur(4px)", // blur background for nice effect
            animation: "fadeIn 0.3s ease-in-out",
          }}
        >
          <Card
            className="shadow-lg text-center p-5"
            style={{
              borderRadius: "20px",
              minWidth: "320px",
              maxWidth: "400px",
              background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)", // gradient background
              color: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              transform: "scale(0.9)",
              animation: "scaleIn 0.3s forwards",
            }}
          >
            <CardBody>
              <div style={{ fontSize: "40px", marginBottom: "15px" }}>
                <i className="bi bi-house-door-fill"></i>
              </div>
              <h4 className="mb-3" style={{ fontWeight: "700" }}>Welcome!</h4>
              <p className="mb-4" style={{ fontSize: "0.95rem" }}>
                Login or signup to explore your dream properties.
              </p>
              <div className="d-flex justify-content-around mb-3">
                <Button
                  color="light"
                  style={{ color: "#2575fc", fontWeight: "600" }}
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button
                  color="light"
                  style={{ color: "#6a11cb", fontWeight: "600" }}
                  onClick={() => navigate("/signup")}
                >
                  Signup
                </Button>
              </div>
              <Button
                color="link"
                className="mt-2"
                style={{ color: "#fff", fontSize: "0.85rem" }}
                onClick={() => setShowAuthCard(false)}
              >
                Close
              </Button>
            </CardBody>
          </Card>

          {/* Animations */}
          <style>
            {`
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }
        @keyframes scaleIn {
          from {transform: scale(0.8);}
          to {transform: scale(1);}
        }
      `}
          </style>
        </div>
      )}
      {/* 🔹 Banner + Header */}
      <section className="banner">
        <header>
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              {/* Logo */}
              <Link className="p-0" to="/">
                <img src={Logo} alt="logo" />
              </Link>

              {/* Desktop Nav */}
              <ul className="d-none d-lg-flex align-items-center gap-4 m-0">
                <li>
                  <Link className={currentPath === "/" ? "active" : ""} to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className={currentPath === "/about" ? "active" : ""}
                    to="/about"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    className={currentPath === "/properties" ? "active" : ""}
                    to="/properties"
                  >
                    Properties
                  </Link>
                </li>
                <li>
                  <Link
                    className={currentPath === "/contact" ? "active" : ""}
                    to="/contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              {/* Right Side */}
              <ul className="d-flex align-items-center gap-3 m-0">
                {/* Add Property → text on desktop, + icon on mobile */}
                <li className="d-none d-lg-block">
                  <Button className="add-header-btn" onClick={() => navigate("/addproduct")}>Add Property</Button>
                </li>
                <li className="d-lg-none">
                  <Button className="add-header-btn-circle" onClick={() => navigate("/addproduct")}>
                    <i className="bi bi-plus"></i>
                  </Button>
                </li>

                {/* User */}
                <li>
                  <Button className="add-header-btn-circle" onClick={() => navigate("/profile")}>
                    <i className="bi bi-person-circle"></i>
                  </Button>
                </li>

                {/* Hamburger / Close */}
                <li className="d-lg-none">
                  <Button
                    className="add-header-btn-circle"
                    onClick={() => setOffCanvas(!offcanvas)}
                  >
                    <i className={`bi ${offcanvas ? "bi-x" : "bi-list"}`}></i>
                  </Button>
                </li>
              </ul>
            </div>
          </Container>
        </header>

        {/* 🔹 Banner Content */}
        <Container>
          <Card className="my-card"></Card>
          <h1 className="main-title">
            Find The Perfect Place to <br /> Live With your Family
          </h1>
          <div className="search-box my-4">
            <div className="d-flex align-items-center gap-2">
              <div className="col-auto">
                <Button
                  className={`search-bar-top-btn ${selectedType === "2" ? "type-btn-active" : ""
                    }`}
                  onClick={() => setSelectedType("2")}
                >
                  Rent
                </Button>
              </div>
              <div className="col-auto">
                <Button
                  className={`search-bar-top-btn ${selectedType === "1" ? "type-btn-active" : ""
                    }`}
                  onClick={() => setSelectedType("1")}
                >
                  Sale
                </Button>
              </div>
              <div className="col-auto">
                <Button
                  className={`search-bar-top-btn ${selectedType === "3" ? "type-btn-active" : ""
                    }`}
                  onClick={() => setSelectedType("3")}
                >
                  Lease
                </Button>
              </div>
            </div>
            <Row>
              <Col xs={12} lg={8}>
                <Row className="box">
                  <Col xs={12} md={6} lg={4}>
                    <Input
                      autoComplete="off"
                      type="text"
                      name="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search Here"
                    />
                  </Col>
                  <Col xs={12} md={6} lg={4}>
                    <select
                      className="form-select"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      <option value="">All</option>
                      <option value="1">Home</option>
                      <option value="2">Land</option>
                      <option value="3">Plot</option>
                      <option value="4">Commercial</option>
                      <option value="5">Apartment</option>
                      <option value="6">Individual Home</option>
                      <option value="7">Villa</option>
                    </select>
                  </Col>

                  <Col xs={12} md={6} lg={4}>
                    <Button className="search-btn" onClick={handleSearchSubmit}>Search</Button>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
          <h3 className="sub-title">
            We’ve more than 54,000 apartments, place & plot.
          </h3>
          <div className="big">
            <img src={Banner} alt="banner" />
          </div>
          <div className="home-art d-none d-lg-block">
            <img src={HomeArt} alt="banner" />
          </div>
          <div className="round d-none d-lg-block">
            <img src={Round} alt="banner" />
          </div>
        </Container>
      </section>

      {/* Properties Section */}
      <section className="recent-properties">
        <div className="title-wrapper">
          <h6 className="mb-3 text-center">OUR PROPERTIES</h6>
          <h2 className="text-center fw-bold">Our Featured Properties</h2>
          <h3 className="bg-title">Properties</h3>
        </div>

        <Container>
          <Row>
            {[...Array(6)].map((_, index) => (
              <Col xs={12} md={6} lg={4} key={index}>
                <div className="property-card">
                  <Slider {...propertySlider}>
                    {[img1, img2, img3].map((img, idx) => (
                      <div className="slider-images" key={idx}>
                        <img
                          src={img}
                          alt={`Image ${idx}`}
                          style={{ width: "100%", borderRadius: "8px" }}
                        />
                      </div>
                    ))}
                  </Slider>
                  <div className="property-card-content px-4 pt-2 pb-3">
                    <h6>{newList.propertyType}</h6>
                    <h4>{newList.name}</h4>
                    <h6 className="mt-3">
                      <i className="bi bi-geo-alt-fill me-2"></i>{" "}
                      {newList.siteLocation}
                    </h6>
                    <div className="d-flex align-items-center justify-content-between mt-3">
                      <div className="d-flex align-items-center">
                        <i className="bx bx-bed me-2 fs-6"></i>Beds:{" "}
                        {newList.beds}
                      </div>
                      <div className="d-flex align-items-center">
                        <i className="bx bx-bath me-2 fs-6"></i>Baths:{" "}
                        {newList.baths}
                      </div>
                      <div className="d-flex align-items-center">
                        <i className="bx bx-area me-2 fs-6"></i>Sqft:{" "}
                        {newList.sqft}
                      </div>
                    </div>
                  </div>
                  <div className="property-transection text-capitalize">
                    {"For " + newList.transType}
                  </div>
                  <div className="property-price text-capitalize">
                    {"₹ " + newList.price + " only"}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Who We Are Section */}
      <section className="who">
        <div className="title-wrapper">
          <h6 className="mb-3 text-center">Who We Are</h6>
          <h2 className="text-center fw-bold">About</h2>
          <h3 className="bg-title">Who we Are</h3>
        </div>

        <Container>
          <Row className="align-items-center">
            <Col xs={12} md={6}>
              <div className="mb-3 who-left">
                <img src={Who1} alt="img-1" className="who-main-img" />
              </div>
            </Col>
            <Col xs={12} md={6} className="who-right">
              <h2 className="who-we-title">
                We are Offering The Best <br /> Real Estate Property For All
              </h2>
              <p>
                Make a type specimen book. It has survived not only five
                centuries, but also the leap into electronic typesetting,
                remaining essentially electronic typesettings pecimen book
              </p>
              <Row className="mt-4">
                <Col xs={6}>
                  <div className="who-feature">
                    <div className="who-icon">
                      <img src={Person} alt="people icon" />
                    </div>
                    <div className="who-text">
                      <h4 className="mb-0">
                        <CountUp end={55} duration={3} suffix="K" />
                      </h4>
                      <small>Satisfied People</small>
                    </div>
                  </div>
                </Col>
                <Col xs={6}>
                  <div className="who-feature">
                    <div className="who-icon">
                      <img src={Tick} alt="verified icon" />
                    </div>
                    <div className="who-text">
                      <h4 className="mb-0">
                        <CountUp end={11} duration={3} suffix="K" />
                      </h4>
                      <small>Verified Property</small>
                    </div>
                  </div>
                </Col>
              </Row>
              <p className="mt-3">
                Make a type specimen book. It has survived not only five
                centuries, but also the leap into electronic typesetting,
                remaining essentially electronic typesettings pecimen book
              </p>
              <Button className="who-btn mt-3">Contact With Us</Button>
            </Col>
          </Row>
        </Container>

        <div className="who-bg-art">
          <img src={HomeShape2} alt="background" />
        </div>
      </section>

      {/* Category Section */}
      {
        <section className="category-section">
          <Container>
            <div className="category-title">
              <span className="cat-subtitle">• PROPERTY TYPE</span>
              <h2 className="cat-heading">Let’s Explore by Property Type</h2>
            </div>

            <Slider {...sliderSettings} className="category-slider">
              {categories.map((cat, index) => (
                <div className="category-card" key={index}>
                  <div className="category-inner">
                    {cat.icon}
                    <h4>{cat.title}</h4>
                    <p>{cat.listings}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </Container>
        </section>
      }

      {/* Video Tour Section */}
      <section
        className="video-tour"
        style={{ backgroundImage: `url(${HomeBackground})` }}
      >
        <div className="overlay"></div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="video-box animate-box">
                <span className="video-subtitle animate-fade">
                  • LET’S TAKE A TOUR
                </span>
                <h2 className="video-title animate-fade-delay">
                  Search Property Smarter, <br /> Quicker & Anywhere
                </h2>
                <a
                  href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-play d-flex align-items-center gap-2 mt-3 animate-fade-delay2"
                >
                  <div className="play-icon">
                    <i className="bi bi-play-fill"></i>
                  </div>
                  <span>Play Video</span>
                </a>
              </div>
            </div>
            <div className="col-lg-7 col-md-6 d-none d-md-block text-center">
              <h1 className="video-text animate-text">Property For All</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <Container>
          <Row className="align-items-center">
            <Col
              lg={4}
              md={12}
              className="position-relative text-center mb-4 mb-lg-0"
            >
              <img
                src={HomeShape3}
                alt="home-shape"
                className="contact-home-shape"
              />
              <img src={GirlBanner} alt="girl" className="contact-girl" />
            </Col>

            <Col
              lg={4}
              md={12}
              className="contact-content text-center text-lg-start mb-4 mb-lg-0"
            >
              <h2 className="contact-title">
                We’re Providing the Best <br /> Real Estate Services
              </h2>
              <p className="contact-subtitle">
                Make a type specimen book. It has survived not only five
                centuries, but also the leap into.
              </p>
              <div className="d-flex flex-column gap-3 align-items-center align-items-lg-start">
                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-telephone-fill contact-icon"></i>
                  <div>
                    <strong>Our Hot Line:</strong> <br /> +88 1950 555 33
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-envelope-fill contact-icon"></i>
                  <div>
                    <strong>Mail Us:</strong> <br /> info@gmail.com
                  </div>
                </div>
              </div>
              <Button className="contact-btn mt-4">Contact With Us</Button>
            </Col>

            <Col lg={4} md={12} className="text-center">
              <img
                src={ContactBanner}
                alt="banner"
                className="contact-banner"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer Section */}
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

      <section>
        <div className="footer-bottom text-center">
          <p>2025 © All right reserved by Qads Digital Marketing</p>
        </div>
      </section>
    </React.Fragment>
  );
};

export default Home;
