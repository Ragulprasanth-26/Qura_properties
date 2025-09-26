import React, { useState, useEffect } from "react";
import {
  Container,
  Button,
  Col,
  Row,
  Input,
  Form,
  FormGroup,
  Label,
} from "reactstrap";
import { req } from "../../Helpers/api";
import { Link, useLocation } from "react-router-dom";
import img1 from "../../Assets/images/1.jpg";
import img2 from "../../Assets/images/2.jpg";
import img3 from "../../Assets/images/3.jpg";
import Slider from "react-slick";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const PropertyList = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [properties, setProperties] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [showFavOnly, setShowFavOnly] = useState(false);
  const [filters, setFilters] = useState({
    category_id: queryParams.get("category") || "",
    type_id: queryParams.get("type") || "",
    min_price: "",
    max_price: "",
    beds: "",
    baths: "",
    min_sqft: "",
    max_sqft: "",
    search: queryParams.get("search") || "",
  });

  // ✅ Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const baseURL = "http://localhost/qura_properties/properties";
  const defaultImages = [img1, img2, img3];

  // Fetch properties
  const fetchData = async (pageNumber = 1) => {
    try {
      if (showFavOnly) {
        const res = await req("get", `/favourites/list.php?page=${pageNumber}`);
        if (res?.data?.success) {
          setProperties(res.data.data);
          setFavourites(res.data.data.map((f) => f.property_id));
          setPage(res.data.page);
          setTotalPages(res.data.total_pages);
        }
        return;
      }

      const query = new URLSearchParams(
        Object.fromEntries(Object.entries(filters).filter(([_, v]) => v !== ""))
      );
      query.append("page", pageNumber);

      const res = await req(
        "get",
        `/properties/search_prop.php?${query.toString()}`
      );
      if (res?.data?.success) {
        setProperties(res.data.data);
        setPage(res.data.page);
        setTotalPages(res.data.total_pages);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch favourites separately
  const fetchFavourites = async () => {
    try {
      const res = await req("get", "/favourites/list.php");
      if (res?.data?.success) {
        setFavourites(res.data.data.map((f) => f.property_id));
      }
    } catch (err) {
      console.error("Error fetching favourites:", err);
    }
  };

  useEffect(() => {
    fetchData(page);
    fetchFavourites();
  }, [showFavOnly]);

  // ✅ Debounced auto-search when filters change
  useEffect(() => {
    if (!showFavOnly) {
      const delay = setTimeout(() => {
        fetchData(1); // reset to first page
      }, 500); // debounce 500ms
      return () => clearTimeout(delay);
    }
  }, [filters]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addFavourite = async (property_id) => {
    try {
      const res = await req("post", "/favourites/add.php", { property_id });
      if (res?.data?.success) {
        setFavourites([...favourites, property_id]);
      }
    } catch (err) {
      console.error("Error adding favourite:", err);
    }
  };

  const removeFavourite = async (property_id) => {
    try {
      const res = await req("delete", "/favourites/remove.php", { property_id });
      if (res?.data?.success) {
        setFavourites(favourites.filter((id) => id !== property_id));
        if (showFavOnly) {
          setProperties(properties.filter((p) => p.property_id !== property_id));
        }
      }
    } catch (err) {
      console.error("Error removing favourite:", err);
    }
  };

  const toggleFavourite = (e, property_id) => {
    e.stopPropagation();
    e.preventDefault();
    if (favourites.includes(property_id)) {
      removeFavourite(property_id);
    } else {
      addFavourite(property_id);
    }
  };

  const categoryMap = {
    1: "Home",
    2: "Land",
    3: "Plot",
    4: "Commercial",
    5: "Apartment",
    6: "Individual Home",
    7: "Villa",
  };

  return (
    <>
      <section className="breadcrump-section">
        <div className="overlay"></div>
        <div className="container-fluid h-100 d-flex align-items-center">
          <div className="breadcrumb-content px-5">
            <ul className="breadcrumb mb-0">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <span className="mx-2">{">"}</span>
              </li>
              <li>Properties</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="recent-properties">
        <div className="title-wrapper">
          <h6 className="mb-3 text-center">OUR PROPERTIES</h6>
          <h2 className="text-center fw-bold">Our Featured Properties</h2>
          <h3 className="bg-title">Properties</h3>
        </div>
        <Container>
          <Row>
            {/* LEFT SIDE - Advanced Search */}
            <Col
              md={3}
              className="mb-4"
              style={{ position: "sticky", top: "20px", alignSelf: "flex-start" }}
            >
              <div className="search-sidebar p-3 border rounded bg-light">
                <h5 className="mb-3">Advanced Search</h5>
                <Form>
                  <FormGroup>
                    <Label>Category</Label>
                    <Input
                      type="select"
                      name="category_id"
                      value={filters.category_id}
                      onChange={handleChange}
                    >
                      <option value="">All</option>
                      <option value="1">Home</option>
                      <option value="2">Land</option>
                      <option value="3">Plot</option>
                      <option value="4">Commercial</option>
                      <option value="5">Apartment</option>
                      <option value="6">Individual Home</option>
                      <option value="7">Villa</option>
                    </Input>
                  </FormGroup>

                  <FormGroup>
                    <Label>Type</Label>
                    <Input
                      type="select"
                      name="type_id"
                      value={filters.type_id}
                      onChange={handleChange}
                    >
                      <option value="">All</option>
                      <option value="1">Sale</option>
                      <option value="2">Rent</option>
                      <option value="3">Lease</option>
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label>Price Range</Label>
                    <Row>
                      <Col>
                        <Input
                          type="number"
                          name="min_price"
                          placeholder="Min"
                          value={filters.min_price}
                          onChange={handleChange}
                        />
                      </Col>
                      <Col>
                        <Input
                          type="number"
                          name="max_price"
                          placeholder="Max"
                          value={filters.max_price}
                          onChange={handleChange}
                        />
                      </Col>
                    </Row>
                  </FormGroup>

                  <FormGroup>
                    <Label>Beds</Label>
                    <Input
                      type="number"
                      name="beds"
                      value={filters.beds}
                      onChange={handleChange}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Baths</Label>
                    <Input
                      type="number"
                      name="baths"
                      value={filters.baths}
                      onChange={handleChange}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Square Feet</Label>
                    <Row>
                      <Col>
                        <Input
                          type="number"
                          name="min_sqft"
                          placeholder="Min"
                          value={filters.min_sqft}
                          onChange={handleChange}
                        />
                      </Col>
                      <Col>
                        <Input
                          type="number"
                          name="max_sqft"
                          placeholder="Max"
                          value={filters.max_sqft}
                          onChange={handleChange}
                        />
                      </Col>
                    </Row>
                  </FormGroup>

                  <FormGroup check className="mb-3">
                    <Input
                      type="checkbox"
                      checked={showFavOnly}
                      onChange={() => setShowFavOnly(!showFavOnly)}
                    />{" "}
                    <Label check>Show Favourites Only</Label>
                  </FormGroup>
                </Form>
              </div>
            </Col>

            {/* RIGHT SIDE - Properties List */}
            <Col md={9}>
              <Row>
                {properties.length === 0 ? (
                  <p className="text-center">No properties found.</p>
                ) : (
                  properties.map((property) => {
                    const isFav = favourites.includes(property.property_id);
                    return (
                      <Col
                        xs={12}
                        md={6}
                        lg={4}
                        key={property.property_id}
                        className="mb-4"
                      >
                        <div
                          className="property-card position-relative"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                            border: "1px solid #eaeaea",
                            borderRadius: "12px",
                            overflow: "hidden",
                            background: "#fff",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                          }}
                        >
                          {/* ❤️ Favourite Button */}
                          <button
                            onClick={(e) => toggleFavourite(e, property.property_id)}
                            className="fav-btn"
                            style={{
                              position: "absolute",
                              top: "10px",
                              right: "10px",
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              zIndex: 2,
                            }}
                          >
                            {isFav ? (
                              <FaHeart color="red" size={22} />
                            ) : (
                              <FaRegHeart color="gray" size={22} />
                            )}
                          </button>

                          <Link
                            to={`/property/${property.property_id}`}
                            style={{ textDecoration: "none", color: "inherit" }}
                          >
                            <Slider {...settings}>
                              {(property.gallery_imgs && property.gallery_imgs.length > 0
                                ? property.gallery_imgs
                                : defaultImages
                              ).map((img, idx) => (
                                <div key={idx} className="slider-images">
                                  <img
                                    src={
                                      typeof img === "string"
                                        ? img.startsWith("http")
                                          ? img
                                          : `${baseURL}/${img}`
                                        : img
                                    }
                                    alt={`property-img-${idx}`}
                                    style={{
                                      width: "100%",
                                      height: "220px",
                                      objectFit: "cover",
                                    }}
                                    onError={(e) => (e.currentTarget.src = img1)}
                                  />
                                </div>
                              ))}
                            </Slider>

                            {/* ✅ Property Content */}
                            <div
                              className="property-card-content"
                              style={{
                                flex: 1,
                                padding: "12px 16px",
                                overflow: "hidden",
                                wordWrap: "break-word",
                              }}
                            >
                              <h6
                                style={{
                                  color: "#07c196",
                                  fontSize: "14px",
                                  marginBottom: "4px",
                                }}
                              >
                                {categoryMap[property.category_id] || "Unknown"}
                              </h6>
                              <h4
                                style={{
                                  fontWeight: "700",
                                  fontSize: "16px",
                                  marginBottom: "6px",
                                }}
                              >
                                {property.property_name}
                              </h4>
                              <h6 style={{ fontSize: "13px", color: "#555" }}>
                                <i className="bi bi-geo-alt-fill me-2"></i>
                                {property.property_address}
                              </h6>
                              <div
                                className="d-flex align-items-center justify-content-between mt-3"
                                style={{ fontSize: "13px" }}
                              >
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-bed me-2 fs-6"></i>Beds :{" "}
                                  {property.beds || 0}
                                </div>
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-bath me-2 fs-6"></i>Baths :{" "}
                                  {property.baths || 0}
                                </div>
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-area me-2 fs-6"></i>Sqft :{" "}
                                  {property.sqft}
                                </div>
                              </div>
                            </div>

                            {/* ✅ Transaction Type */}
                            <div
                              className="property-transection text-capitalize"
                              style={{
                                position: "absolute",
                                top: "15px",
                                left: "15px",
                                background: "#07c196",
                                color: "#fff",
                                padding: "4px 10px",
                                fontSize: "12px",
                                borderRadius: "6px",
                              }}
                            >
                              For {property.type_id === 1 ? "Sale" : "Rent"}
                            </div>

                            {/* ✅ Price */}
                            {property.price && (
                              <div
                                className="property-price text-capitalize"
                                style={{
                                  fontSize: "18px",
                                  fontWeight: "700",
                                  padding: "10px 16px",
                                  color: "#fff",
                                }}
                              >
                                ₹{" "}
                                {parseFloat(property.price).toLocaleString(
                                  "en-IN"
                                )}{" "}
                                only
                              </div>
                            )}
                          </Link>
                        </div>
                      </Col>
                    );
                  })
                )}
              </Row>

              {/* ✅ Pagination Controls */}
              <div className="d-flex justify-content-center mt-4">
                <Button
                  disabled={page === 1}
                  onClick={() => fetchData(page - 1)}
                  className="me-2"
                >
                  Prev
                </Button>

                {[...Array(totalPages)].map((_, idx) => (
                  <Button
                    key={idx + 1}
                    color={page === idx + 1 ? "primary" : "secondary"}
                    onClick={() => fetchData(idx + 1)}
                    className="mx-1"
                  >
                    {idx + 1}
                  </Button>
                ))}

                <Button
                  disabled={page === totalPages}
                  onClick={() => fetchData(page + 1)}
                  className="ms-2"
                >
                  Next
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default PropertyList;
