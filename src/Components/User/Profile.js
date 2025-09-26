import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardBody, Spinner, Button } from "reactstrap";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch Profile
  const fetchProfile = async () => {
    try {
      const res = await req("get", "/users/view.php");
      if (res?.data?.success) {
        setUser(res?.data?.user);
      } else {
        toast.error(res?.data?.msg || "Failed to fetch profile");
      }
    } catch (err) {
      toast.error("Error fetching profile");
    }
  };

  // Fetch Subscription (only for non-admin)
  const fetchSubscription = async () => {
    if (user?.role === "admin") return; // skip fetch for admin
    try {
      const res = await req("get", "/payments/status.php");
      if (res?.data?.success) {
        setSubscription(res.data.data);
      }
    } catch (err) {
      toast.error("Error fetching subscription");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchProfile();
    };
    loadData();
  }, []);

  // Fetch subscription once user is loaded and is not admin
  useEffect(() => {
    if (user && user.role !== "admin") {
      fetchSubscription().finally(() => setLoading(false));
    } else if (user) {
      setLoading(false); // admin, no subscription fetch
    }
  }, [user]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner color="success" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <p className="text-danger">No profile data available.</p>
      </div>
    );
  }

  const isAdmin = user.role === "admin";

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    setUser(null);
    navigate("/login");
  };

  return (
    <section className="profile-section py-5">
      <div className="title-wrapper text-center mb-4">
        <h6 className="mb-2">USER DASHBOARD</h6>
        <h2 className="fw-bold">My Profile</h2>
        <h3 className="bg-title">Account</h3>
      </div>

      <Container>
        <Row className="justify-content-center align-items-stretch g-4">
          {/* Profile Card */}
          <Col md={isAdmin ? 6 : 5} className="d-flex justify-content-center">
            <Card className="shadow-lg h-100 flex-fill" style={{ borderRadius: "15px" }}>
              <CardBody className="d-flex flex-column text-center">
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    background: "#07c196",
                    color: "#fff",
                    fontSize: "32px",
                    fontWeight: "bold",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                <h4 className="fw-bold mb-3">
                  {user.name?.charAt(0).toUpperCase() + user.name?.slice(1)}
                </h4>

                <p className="text-muted mb-2 fw-bold">{user.email}</p>
                <p className="mb-2"><strong>Phone: </strong>{user.phone}</p>
                <p className="mb-2"><strong>Role: </strong>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</p>
                <p className="mb-4"><strong>Joined: </strong>{new Date(user.created_at).toLocaleString()}</p>

                <div className="mt-2 d-flex justify-content-center gap-2">
                  <Button
                    color="primary"
                    className="fw-bold px-4"
                    onClick={() => navigate("/myproperties")}
                  >
                    My Properties
                  </Button>
                  <Button
                    color="danger"
                    className="fw-bold px-4"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>

          {/* Subscription Card - Only for non-admin */}
          {!isAdmin  && (
            <Col md={5} className="d-flex">
              <Card className="shadow-lg h-100 flex-fill" style={{ borderRadius: "15px" }}>
                <CardBody className="d-flex flex-column text-center">
                  <div
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      background: "#07c196",
                      color: "#fff",
                      fontSize: "32px",
                      fontWeight: "bold",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                    }}
                  >
                    S
                  </div>

                  <h4 className="fw-bold mb-3">Subscription Status</h4>

                  {subscription ? (
                    <>
                      <p className="mb-2"><strong>Plan:</strong> {subscription.plan_name}</p>
                      <p className="mb-2">
                        <strong>Status:</strong>{" "}
                        <span className={subscription.status === "active" ? "text-success" : "text-danger"}>
                          {subscription.status}
                        </span>
                      </p>
                      <p className="mb-2"><strong>Started On:</strong> {new Date(subscription.start_date).toLocaleDateString()}</p>
                      <p className="mb-0"><strong>Expires On:</strong> {new Date(subscription.end_date).toLocaleDateString()}</p>
                    </>
                  ) : (
                    <div className="mt-auto">
                      <Button
                        color="success"
                        className="fw-bold px-4 mt-3"
                        onClick={() => navigate("/subscribe")}
                      >
                        Subscribe
                      </Button>
                    </div>
                  )}
                </CardBody>
              </Card>
            </Col>
          )}
        </Row>
      </Container>
    </section>
  );
};

export default ProfilePage;
