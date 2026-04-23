import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import AuthForm from "../components/AuthForm";

function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/api/register", formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="page-shell auth-shell">
      <AuthForm
        title="Create Account"
        fields={[
          { name: "name", label: "Name", type: "text", placeholder: "Enter your name" },
          { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter your password" }
        ]}
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Register"
        error={error}
        footer={
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        }
      />
    </div>
  );
}

export default RegisterPage;

