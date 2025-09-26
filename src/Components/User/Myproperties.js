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
import { Link } from "react-router-dom";
import img1 from "../../Assets/images/1.jpg";
import img2 from "../../Assets/images/2.jpg";
import img3 from "../../Assets/images/3.jpg";
import Slider from "react-slick";

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    min_price: "",
    max_price: "",
    beds: "",
    baths: "",
    min_sqft: "",
    max_sqft: "",
    search: "",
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

  // Fetch my properties
  const fetchData = async (pageNumber = 1) => {
    try {
      const query = new URLSearchParams(
        Object.fromEntries(Object.entries(filters).filter(([_, v]) => v !== ""))
      );
      query.append("page", pageNumber);

      const res = await req("get", `/properties/myprop.php?${query.toString()}`);
      if (res?.data?.success) {
        setProperties(res.data.properties || []);
        setPage(res.data.page || 1);
        setTotalPages(res.data.total_pages || 1);
      }
    } catch (err) {
      console.error("Error fetching properties:", err);
    }
  };

  useEffect(() => {
    fetchData(page);
  }, []);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchData(1); // reset to first page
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
    <section className="my-properties">
      <div className="title-wrapper">
        <h6 className="mb-3 text-center">MY PROPERTIES</h6>
        <h2 className="text-center fw-bold">Manage Your Properties</h2>
        <h3 className="bg-title">Dashboard</h3>
      </div>
      <Container>
        <Row>
          {/* LEFT SIDE - Filter Search */}
          <Col md={3} className="mb-4" style={{ position: "sticky", top: "20px", alignSelf: "flex-start" }}>
            <div className="search-sidebar p-3 border rounded bg-light">
              <h5 className="mb-3">Filter My Properties</h5>
              <Form onSubmit={handleSearch}>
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

                <Button color="success" type="submit" block>
                  Apply Filters
                </Button>
              </Form>
            </div>
          </Col>

          {/* RIGHT SIDE - My Properties List */}
          <Col md={9}>
            <Row>
              {properties.length === 0 ? (
                <p className="text-center">You haven't added any properties yet.</p>
              ) : (
                properties.map((property) => (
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
                      <Link
                        to={`/property/${property.property_id}`}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <Slider {...settings}>
                          {(Array.isArray(property.gallery_imgs) &&
                          property.gallery_imgs.length > 0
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

                        {/* Property Content */}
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
                            {property.property_name || "Untitled Property"}
                          </h4>
                          <h6 style={{ fontSize: "13px", color: "#555" }}>
                            <i className="bi bi-geo-alt-fill me-2"></i>
                            {property.property_address || "Address not available"}
                          </h6>
                          <div
                            className="d-flex align-items-center justify-content-between mt-3"
                            style={{ fontSize: "13px" }}
                          >
                            <div className="d-flex align-items-center">
                              <i className="bx bx-bed me-2 fs-6"></i>Beds :{" "}
                              {property.beds ?? 0}
                            </div>
                            <div className="d-flex align-items-center">
                              <i className="bx bx-bath me-2 fs-6"></i>Baths :{" "}
                              {property.baths ?? 0}
                            </div>
                            <div className="d-flex align-items-center">
                              <i className="bx bx-area me-2 fs-6"></i>Sqft :{" "}
                              {property.sqft ?? "N/A"}
                            </div>
                          </div>
                        </div>

                        {/* Transaction Type */}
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

                        {/* Price */}
                        {property.price && (
                          <div
                            className="property-price text-capitalize"
                            style={{
                              fontSize: "18px",
                              fontWeight: "700",
                              padding: "10px 16px",
                              color: "#fff",
                              background: "#07c196",
                            }}
                          >
                            ₹{" "}
                            {parseFloat(property.price).toLocaleString("en-IN")}{" "}
                            only
                          </div>
                        )}
                      </Link>

                      {/* Edit Button Only */}
                      <div className="d-flex justify-content-start p-2 border-top bg-light">
                        <Button
                          size="sm"
                          color="primary"
                          tag={Link}
                          to={`/property/update/${property.property_id}`}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  </Col>
                ))
              )}
            </Row>

            {/* Pagination Controls */}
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
  );
};

export default MyProperties;
