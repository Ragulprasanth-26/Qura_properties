import React, { useState } from "react";
import { req } from "../../Helpers/api";
import { toast } from "react-toastify";
import { useAuth } from "../../Context/AuthenticateProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";
import loginImg from "../../Assets/images/loginpageImg1.jpg";
import Cookies from "js-cookie";
import "../../Assets/css/style.css";
import Logo from "../../Assets/images/logo_light.svg";
const Login = () => {
  const location = useLocation();
  const { logIn } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [disable, setDisable] = useState(false);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (!data?.email || !validEmail.test(data?.email)) {
        toast.error("Check Email address");
      } else if (!data?.password?.trim() || data?.password.length < 8) {
        toast.error("Password must be at least 8 characters");
      } else {
        setDisable(true);
        const value = await req("post", "/auth/login.php", data);

        if (value?.data?.success) {
          logIn(value?.data?.token, value?.data?.role);
          toast.success("Login Successful");
          const userRole = Cookies.get("person");
          userRole === "admin" ? navigate("/dashboard") : navigate("/");
        } else {
          toast.error(value?.msg || "Login failed");
          setDisable(false);
        }
      }
    } catch (err) {
      console.error("Error logging in:", err);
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
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div
        className="card shadow-lg p-5 text-white"
        style={{
          width: "100%",
          maxWidth: "480px",
          borderRadius: "20px",
          background: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <div className="text-center mb-4">
           <img src={Logo} alt="logo" height="50" />
          <h2 className="fw-bold">Welcome Back</h2>
          <p className="text-light opacity-75">Login to continue</p>
        </div>

        <form onSubmit={submit}>
          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="form-label fw-bold text-white">
              Email
            </label>
            <input
              type="email"
              autoComplete="off"
              name="email"
              className="form-control form-control-lg bg-transparent text-white border-light"
              id="email"
              placeholder="Enter Email Address"
              onChange={handleChange}
              value={data?.email || ""}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="password" className="form-label fw-bold text-white">
              Password
            </label>
            <input
              type="password"
              autoComplete="off"
              name="password"
              className="form-control form-control-lg bg-transparent text-white border-light"
              id="password"
              placeholder="Enter Password"
              onChange={handleChange}
              value={data?.password || ""}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />
          </div>

          {/* Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-success btn-lg fw-bold"
              disabled={disable}
              style={{
                borderRadius: "12px",
                padding: "14px",
                fontSize: "16px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            >
              {disable ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        {/* Redirect to Signup */}
        <p className="mt-4 text-center text-light">
          Don’t have an account?{" "}
          <Link to="/signup" className="fw-bold text-success text-decoration-none">
            Signup here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
