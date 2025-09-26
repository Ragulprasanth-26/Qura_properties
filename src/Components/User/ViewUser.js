import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Spinner,
} from "reactstrap";
import { useParams, useNavigate } from "react-router-dom";
import { req } from "../../Helpers/api"; // axios wrapper

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch user details
  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await req("get", `/users/view.php?id=${id}`);
      if (res?.data?.success) {
        
        setUser(res.data.user);
      }
    } catch (err) {
      console.error("Error fetching user:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner color="primary" />
      </div>
    );
  }
  console.log(user)

  if (!user) {
    return (
      <div className="text-center py-5">
        <p>User not found.</p>
        <Button color="secondary" onClick={() => navigate("/users")}>
          Back to Users
        </Button>
      </div>
    );
  }
 
  // ✅ Capitalize first letters of name
  const formatName = (name) =>
    name
      ? name
          .split(" ")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ")
      : "";

  return (
    <section className="who">
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-sm text-center p-4 border border-dark">
            {/* ✅ Round Avatar with first letter */}
            <div
              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
              style={{ width: "80px", height: "80px", fontSize: "2rem" }}
            >
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <CardBody>
              <CardTitle tag="h4" className="mb-3">
                {formatName(user.name)}
              </CardTitle>

              <CardText>
                <strong>ID:</strong> {user.user_id}
              </CardText>
              <CardText>
                <strong>Email:</strong> {user.email}
              </CardText>
              <CardText>
                <strong>Phone:</strong> {user.phone || "N/A"}
              </CardText>
              <CardText>
                <strong>Role:</strong>{" "}
                <span
                  className={`badge ${
                    user.role === "admin" ? "bg-danger" : "bg-secondary"
                  }`}
                >
                  {user.role}
                </span>
              </CardText>
              <CardText>
                <strong>Created At:</strong>{" "}
                {new Date(user.created_at).toLocaleDateString("en-GB")}
              </CardText>

              <div className="text-center mt-4">
                <Button color="success" onClick={() => navigate("/users")}>
                  Back to Users
                </Button>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
    </section>
  );
};

export default UserDetails;
