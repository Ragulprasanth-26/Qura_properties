import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, CardText, Button } from "reactstrap";
import { req } from "../../Helpers/api";
import moment from "moment";
import { Link } from "react-router-dom";

const EnquiriesDashboard = () => {
  const [enquiries, setEnquiries] = useState([]);

  const fetchEnquiries = async () => {
    try {
      const res = await req("get", "/enquiries/list.php"); // adjust endpoint if needed
      if (res?.data?.success) {
        setEnquiries(res.data.data || []);
      }
    } catch (err) {
      console.error("Error fetching enquiries:", err);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <section className="who">
    <section className="enquiries-dashboard">
      <div className="title-wrapper text-center mb-4">
        <h2 className="fw-bold">Enquiries Dashboard</h2>
        <p>Total Enquiries: {enquiries.length}</p>
      </div>
      <Container>
        <Row>
          {enquiries.length === 0 ? (
            <p className="text-center">No enquiries found.</p>
          ) : (
            enquiries.map((enquiry) => (
              <Col xs={12} md={6} lg={4} key={enquiry.enquiry_id} className="mb-4">
                <Card style={{ height: "100%", border: "2px solid #343a40" }}> {/* Dark border */}
                  <CardBody>
                    {/* Name as centered paragraph */}
                    <p style={{ textAlign: "center", fontWeight: "600", fontSize: "1.1rem", marginBottom: "1rem" }}>
                      {enquiry.user_name}
                    </p>

                    <CardText>
                      <strong>Property:</strong>{" "}
                      <Link to={`/property/${enquiry.property_id}`}>
                        {enquiry.property_name}
                      </Link>
                    </CardText>
                    <CardText>
                      <strong>Message:</strong> {enquiry.message || "No message"}
                    </CardText>
                    <CardText>
                      <small className="text-muted">
                        {moment(enquiry.created_at).format("DD MMM YYYY, hh:mm A")}
                      </small>
                    </CardText>
                    <div className="text-center mt-2">
                      <Button
                        color="primary"
                        size="sm"
                        tag={Link}
                        to={`/property/${enquiry.property_id}`}
                      >
                        View Property
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))
          )}
        </Row>
      </Container>
    </section>
    </section>
  );
};

export default EnquiriesDashboard;
