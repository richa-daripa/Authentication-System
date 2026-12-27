import { Button, Form } from "react-bootstrap"
import AuthLayout from "../components/AuthLayout"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { API_BASEURL } from "../config/apiConfig"
import { toast } from "react-toastify"
import axios from 'axios'

const SignUp = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Username validation
    if (!/^[a-zA-Z]+$/.test(formData.username.trim())) {
      toast.error("Username must contain letters only");
      return;
    }

    // Password validation
    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(`${API_BASEURL}/register`, {
        ...formData,
        username: formData.username.trim(),
        email: formData.email.trim().toLowerCase()
      });

      if (response.data.success) {

        setFormData({ username: "", email: "", password: "" });
        navigate('/register/verify', { replace: true });
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Sign Up">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Username <span className="text-danger">*</span></Form.Label>
          <Form.Control type="text" name="username" value={formData.username} maxLength={25} required onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Email address <span className="text-danger">*</span></Form.Label>
          <Form.Control type="email" name="email" value={formData.email} required onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label className="fw-semibold">Create your password <span className="text-danger">*</span></Form.Label>
          <Form.Control type="password" name="password" value={formData.password} required onChange={handleChange} />
        </Form.Group>

        <Button type="submit" variant="success" className="w-100 mt-4 fw-semibold"
          disabled={loading}>
          {loading ? "Creating your account..." : "Create account"}
        </Button>
      </Form>

      <div className="text-center mt-4">
        <span className="text-muted">
          Already have an account?{" "}
        </span>

        <Link to="/" className="text-primary fw-semibold ">
          Log In
        </Link>
      </div>
    </AuthLayout>
  )
}

export default SignUp