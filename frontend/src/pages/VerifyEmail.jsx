import { Button, Card, Container } from "react-bootstrap"
import { Link } from "react-router-dom"

const VerifyEmail = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Card className="p-4" style={{ width: "800px" }}>
        <h3>Let's verify your email address</h3>
        <p className="text-secondary pt-2">
          We sent an email with a confirmation link to your registered email address.
        </p>
        <h6 className="fw-bold text-center mt-4">
          Cannot find it? Check your spam folder, or try one of these:
        </h6>

        <div className="mt-2 d-flex align-items-center justify-content-evenly">
          <Button variant="outline-light" className="text-primary fw-bold" as={Link} to="/register/error">
            Resend email
          </Button>
          <Link to="/register" className="text-dark">
            Sign up with another email address
          </Link>
        </div>
      </Card>
    </Container>
  )
}

export default VerifyEmail