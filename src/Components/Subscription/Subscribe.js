import React, { useState } from "react";
import { Container, Row, Col, Button, Card, CardBody } from "reactstrap";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import {  useNavigate } from "react-router-dom";
const SubscriptionPage = () => {
  const [loading, setLoading] = useState(false);

  const plans = [
    { id: 1, title: "Monthly Plan", price: 499, desc: "Perfect for short term access." },
    { id: 2, title: "Yearly Plan", price: 4999, desc: "Best value for a full year." },
  ];
  const navigate = useNavigate()
  const subscribe = async (planId) => {
    try {
      setLoading(true);
      const res = await req("post", "/payments/create.php", { plan_id: planId });
      if (res?.data?.success) {
        toast.success(res?.data?.msg || "Subscription successful!");
        navigate(-1)
      } else {
        toast.error(res?.data?.msg || "Failed to subscribe");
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
    <section className="subscription-section py-5">
      <div className="title-wrapper text-center mb-4">
        <h6 className="mb-2">CHOOSE YOUR PLAN</h6>
        <h2 className="fw-bold">Subscription Plans</h2>
        <h3 className="bg-title">Plans</h3>
      </div>
      <Container>
        <Row className="justify-content-center">
          {plans.map((plan) => (
            <Col md={5} className="mb-4" key={plan.id}>
              <Card
                className="text-center shadow-lg h-100"
                style={{
                  borderRadius: "15px",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                }}
                onClick={() => subscribe(plan.id)}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <CardBody>
                  <h4 className="fw-bold" style={{ color: "#07c196" }}>
                    {plan.title}
                  </h4>
                  <h2 className="fw-bolder my-3">
                    ₹ {plan.price.toLocaleString("en-IN")}
                  </h2>
                  <p className="text-muted">{plan.desc}</p>
                  <Button
                    color="success"
                    className="fw-bold px-4 mt-3"
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "Subscribe Now"}
                  </Button>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    </section>
  );
};

export default SubscriptionPage;
