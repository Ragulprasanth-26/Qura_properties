import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button, Container, Offcanvas, OffcanvasHeader, OffcanvasBody } from "reactstrap";
import Logo from "../Assets/images/logo_light.svg";
import Cookies from "js-cookie";

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();
  const [offcanvas, setOffCanvas] = useState(false);

  // Hide header on certain pages
  if (["/", "/about", "/contact","/login","/signup"].includes(currentPath)) return null;

  // Detect role
  const userRole = Cookies.get("person"); // "admin" or "user"

  // Menu items
  const userMenu = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/properties", label: "Properties" },
    { path: "/contact", label: "Contact" },
  ];

  const adminMenu = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/users", label: "Users" },
    { path: "/properties", label: "Properties" },
    { path: "/enquiries", label: "Enquiries" },
    { path: "/properties-views", label: "Properties Views" },
  ];

  const menuItems = userRole === "admin" ? adminMenu : userMenu;

  return (
    <header className="shadow-sm bg-white position-relative">
      <Container>
        <div className="d-flex justify-content-between align-items-center py-2">
          {/* Logo */}
          <Link to="/" className="p-0">
            <img src={Logo} alt="logo" height="40" />
          </Link>

          {/* Desktop Menu */}
          <ul className="d-none d-lg-flex align-items-center gap-4 m-0">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  className={currentPath === item.path ? "active" : ""}
                  to={item.path}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <ul className="d-flex align-items-center gap-3 m-0">
            {/* Add Property - desktop */}
            <li className="d-none d-lg-block">
              <Button
                className="add-header-btn"
                onClick={() => navigate("/addproduct")}
              >
                Add Property
              </Button>
            </li>

            {/* Add Property - mobile icon */}
            <li className="d-lg-none">
              <Button
                className="add-header-btn-circle"
                onClick={() => navigate("/addproduct")}
              >
                <i className="bi bi-plus"></i>
              </Button>
            </li>

            {/* User Icon */}
            <li>
              <Button
                className="add-header-btn-circle"
                onClick={() => navigate("/profile")}
              >
                <i className="bi bi-person-circle"></i>
              </Button>
            </li>

            {/* Hamburger */}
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

      {/* Mobile Offcanvas Menu */}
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
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  className={`d-flex justify-content-between align-items-center ${
                    currentPath === item.path ? "active" : ""
                  }`}
                  to={item.path}
                  onClick={() => setOffCanvas(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </OffcanvasBody>
      </Offcanvas>
    </header>
  );
};

export default Header;
