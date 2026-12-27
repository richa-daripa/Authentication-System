import { Card, Col, Container, Row, Button, Form } from "react-bootstrap"
import { FaCircleUser } from "react-icons/fa6";

const Profile = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={9} lg={8}>
          <Card className="shadow border-0 rounded-4">

            <Card.Header className="bg-primary text-white text-center py-4">
              <h3 className="mb-1">My Profile</h3>
            </Card.Header>

            <Card.Body className="p-4">

              <div className="text-center mb-4">
                <FaCircleUser size={85} color="grey" />
                <h5 className="mt-3 mb-1">Software Developer</h5>
              </div>
              <hr />
              <h5 className="mb-3">Personal Information</h5>

              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control type="text" value="John Doe" readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control type="email" value="john.doe@gmail.com" readOnly />
                    </Form.Group>
                  </Col>

                  <Col md={12}>
                    <Form.Group className="mb-3">
                      <Form.Label>Description</Form.Label>
                      <Form.Control as="textarea" rows={2} readOnly
                        value="Passionate, tech enthusiast, open to work and connect" />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="text-center mt-3">
                  <Button variant="primary" className="px-4">
                    Logout
                  </Button>
                </div>
              </Form>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Profile