import { Button, Form } from "react-bootstrap"
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    pwd: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();

  }

  return (
    <AuthLayout title="Log In">

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Email address</Form.Label>
          <Form.Control type="email" name="email" value={formData.email} required onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label className="fw-semibold">Password</Form.Label>
          <Form.Control type="password" name="pwd" value={formData.pwd} required onChange={handleChange} />
        </Form.Group>

        <div className="text-end mb-4">
          <Link to="/reset-password"
            className="text-decoration-none fw-semibold text-primary"
          >
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" variant="success" className="w-100 fw-semibold">
          Login
        </Button>
      </Form>

      <div className="text-center mt-4">
        <span className="text-muted">
          Don't have an account?{" "}
        </span>

        <Link to="/register" className="text-primary fw-semibold">
          Create an account
        </Link>
      </div>

    </AuthLayout>
  )
}

export default Login