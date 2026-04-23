import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import AuthForm from "../components/AuthForm";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/api/login", formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="page-shell auth-shell">
      <AuthForm
        title="Welcome Back"
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter your password" }
        ]}
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Login"
        error={error}
        footer={
          <p>
            Need an account? <Link to="/register">Register</Link>
          </p>
        }
      />
    </div>
  );
}

export default LoginPage;

