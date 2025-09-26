import React, { useState } from "react";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import loginImg from "../../Assets/images/loginpageImg1.jpg";
import { Button, Card, CardBody } from "reactstrap";
import Logo from "../../Assets/images/logo_light.svg";
import "../../Assets/css/style.css";

const Signup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [disable, setDisable] = useState(false);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validPhone = /^[0-9]{10,15}$/;
  const validPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (!data?.name?.trim()) {
        toast.error("Name is required");
      } else if (!data?.email || !validEmail.test(data?.email)) {
        toast.error("Enter a valid email");
      } else if (!data?.phone || !validPhone.test(data?.phone)) {
        toast.error("Enter a valid phone number");
      } else if (!data?.password || !validPassword.test(data?.password)) {
        toast.error(
          "Password must be at least 8 characters, include upper, lower, number & special character"
        );
      } else {
        setDisable(true);
        const value = await req("post", "/auth/register.php", data);
        if (value?.data?.success) {
          toast.success("Signup successful! Please login.");
          navigate("/login");
        } else {
          toast.error(value?.msg || "Signup failed");
        }
        setDisable(false);
      }
    } catch (err) {
      console.error("Error signing up:", err);
      toast.error("Something went wrong!");
      setDisable(false);
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${loginImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <Card
        className="shadow-lg"
        style={{
          borderRadius: "15px",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(0,0,0,0.55)", // Dark semi-transparent
          color: "#fff",
          maxWidth: "420px",
          width: "100%",
          padding: "2rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          animation: "scaleIn 0.3s forwards",
        }}
      >
        <CardBody>
          <div className="text-center mb-3">
            <img src={Logo} alt="logo" height="50" />
          </div>
          <h2 className="text-center mb-4 fw-bold">Signup</h2>
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control form-control-lg bg-transparent text-white border-light"
                placeholder="Enter Full Name"
                onChange={handleChange}
                value={data?.name || ""}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control form-control-lg bg-transparent text-white border-light"
                placeholder="Enter Email"
                onChange={handleChange}
                value={data?.email || ""}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control form-control-lg bg-transparent text-white border-light"
                placeholder="Enter Phone"
                onChange={handleChange}
                value={data?.phone || ""}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-lg bg-transparent text-white border-light"
                placeholder="Enter Password"
                onChange={handleChange}
                value={data?.password || ""}
              />
              <small className="text-light">
                Must be 8+ chars, include upper, lower, number & special char
              </small>
            </div>
            <div className="d-grid mt-4">
              <Button
                color="light"
                style={{ color: "#000", fontWeight: "600" }}
                type="submit"
                disabled={disable}
              >
                {disable ? "Signing up..." : "Signup"}
              </Button>
            </div>
          </form>

          <p className="mt-3 text-center">
            Already have an account?{" "}
            <Link to="/login" className="fw-bold text-light">
              Login here
            </Link>
          </p>
        </CardBody>

        <style>
          {`
            @keyframes scaleIn {
              from {transform: scale(0.8);}
              to {transform: scale(1);}
            }
          `}
        </style>
      </Card>
    </div>
  );
};

export default Signup;
