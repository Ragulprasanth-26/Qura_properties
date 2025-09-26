import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Form,
  FormGroup,
  Input,
  Label,
} from "reactstrap";
import Slider from "react-slick";
import { toast } from "react-toastify";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaCar,
  FaTree,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../Assets/css/propertyDetails.css";
import { req } from "../../Helpers/api";

// Local placeholders
import img1 from "../../Assets/images/1.jpg";
import img2 from "../../Assets/images/2.jpg";
import img3 from "../../Assets/images/3.jpg";
import LogoQads from "../../Assets/images/Q ads Logo.png";

const PropertyDetails = () => {
  const { property_id } = useParams();
  const [property, setProperty] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const baseURL = "http://localhost/qura_properties/properties";
  const defaultImages = [img1, img2, img3];

  const fetchProperty = async () => {
    try {
      const res = await req("get", `/properties/view.php?property_id=${property_id}`);
      if (res?.data?.success) {
        setProperty(res.data.property);
        await req("post", `/views/track.php`, { property_id });
      }
    } catch (err) {
      console.error("Error fetching property details:", err);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [property_id]);

  useEffect(() => {
    const items = document.querySelectorAll(".property-details-card .field-item");
    items.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add("visible");
      }, index * 100);
    });
  }, [property]);

  if (!property) {
    return (
      <Container className="py-5 text-center">
        <h4>Loading property details...</h4>
      </Container>
    );
  }

  const property_type = property.type_name || "";
  const formattedType = property_type.charAt(0).toUpperCase() + property_type.slice(1);

  const gallerySettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  const logic1 = [1, 5, 6, 7];
  const logic2 = [2, 3, 4];
  const categoryId = property.category_id;

  const formatImage = (img) => (img?.startsWith("http") ? img : `${baseURL}/${img}`);
  const galleryImages =
    property.gallery_imgs && property.gallery_imgs.length > 0
      ? property.gallery_imgs.map(formatImage)
      : defaultImages;

  const documents =
    property.property_documents && property.property_documents.length > 0
      ? property.property_documents.map(formatImage)
      : [];

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error("Message cannot be empty!");
      return;
    }

    try {
      setLoading(true);
      const payload = new FormData();
      payload.append("property_id", property_id);
      payload.append("message", message);

      const res = await req("post", "/enquiries/create.php", payload);
      if (res?.data?.success) {
        toast.success("Enquiry sent successfully!");
        setMessage("");
      } else {
        navigate("/subscribe");
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <section className="who">
      <Container className="py-5">
        <Row>
          {/* LEFT SIDE - Gallery + Property Info */}
          <Col md={8}>
            <Card className="mb-4 shadow-sm rounded property-details-card position-relative">
              {/* Price Top-Right */}
              <div
                className="position-absolute text-white fw-bold px-3 py-2"
                style={{
                  top: "10px",
                  right: "10px",
                  background: "#07c196",
                  borderRadius: "8px",
                  fontSize: "1.2rem",
                  zIndex: 2,
                }}
              >
                ₹ {parseFloat(property.price).toLocaleString("en-IN")}
              </div>

              <CardBody>
                <h4 className="fw-bold">{property.property_name}</h4>
                <h6 className="text-muted mb-4 d-flex align-items-center">
                  <FaMapMarkerAlt className="me-2 text-success" /> {property.property_address}
                </h6>

                <Slider {...gallerySettings}>
                  {galleryImages.map((img, idx) => (
                    <div key={idx}>
                      <img
                        src={img}
                        alt={`property-img-${idx}`}
                        style={{ width: "100%", height: "300px", objectFit: "cover" }}
                      />
                    </div>
                  ))}
                </Slider>

                <Row className="mt-4">
                  <Col md={4} className="mb-3 field-item">
                    <p className="d-flex align-items-center">
                      <FaRulerCombined className="me-2 text-success" /> Sqft: {property.sqft}
                    </p>
                  </Col>
                  {logic2.includes(categoryId) && (
                    <Col md={4} className="mb-3 field-item">
                      <p className="d-flex align-items-center">
                        <FaTree className="me-2 text-success" /> Acres: {property.acres || 0}
                      </p>
                    </Col>
                  )}
                  {logic1.includes(categoryId) && (
                    <>
                      <Col md={4} className="mb-3 field-item">
                        <p className="d-flex align-items-center">
                          <FaCar className="me-2 text-success" /> Parking: {property.parking || 0}
                        </p>
                      </Col>
                      <Col md={4} className="mb-3 field-item">
                        <p className="d-flex align-items-center">
                          <FaBed className="me-2 text-success" /> Beds: {property.beds || 0}
                        </p>
                      </Col>
                      <Col md={4} className="mb-3 field-item">
                        <p className="d-flex align-items-center">
                          <FaBath className="me-2 text-success" /> Baths: {property.baths || 0}
                        </p>
                      </Col>
                      <Col md={4} className="mb-3 field-item">
                        <p className="d-flex align-items-center">
                          🏗 Year-Built: {property.year_built || 0}
                        </p>
                      </Col>
                    </>
                  )}
                </Row>

                {/* Amenities Section */}
                {property.amenities && property.amenities.length > 0 && (
                  <Row className="mt-2">
                    <Col md={12} className="mb-3 field-item">
                      <h6 className="fw-bold text-success mb-2">Amenities:</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {property.amenities.map((amenity, idx) => (
                          <span
                            key={idx}
                            style={{
                              background: "#07c196",
                              color: "white",
                              padding: "0.3rem 0.6rem",
                              borderRadius: "5px",
                              fontSize: "0.85rem",
                            }}
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </Col>
                  </Row>
                )}
              </CardBody>
            </Card>
          </Col>

          {/* RIGHT SIDE - Documents + Enquiry */}
          <Col md={4}>
            {documents.length > 0 && (
              <Card className="shadow-sm rounded border border-dark mb-4">
                <CardBody>
                  <h5 className="fw-bold mb-3">Property Documents</h5>
                  {documents.map((doc, idx) => (
                    <div key={idx} className="mb-2">
                      <a
                        href={doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-success fw-bold"
                      >
                        📂 Document {idx + 1}
                      </a>
                    </div>
                  ))}
                </CardBody>
              </Card>
            )}

            <Card className="shadow-sm rounded border border-dark">
              <CardBody className="text-center">
                <img
                  src={LogoQads}
                  alt="Qura_properties"
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid #07c196",
                    marginBottom: "1rem",
                  }}
                />

                <Form onSubmit={handleEnquiry}>
                  <FormGroup>
                    <Label>Message *</Label>
                    <Input
                      type="textarea"
                      rows="3"
                      placeholder="Write your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <Button color="success" block disabled={loading}>
                    {loading ? "Sending..." : "Enquiry Now"}
                  </Button>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default PropertyDetails;
