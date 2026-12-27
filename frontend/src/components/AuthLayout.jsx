import { Card, Container } from "react-bootstrap"

const AuthLayout = ({ title, subtitle,children }) => {
    return (
        <Container fluid className="min-vh-100 d-flex justify-content-center align-items-center bg-warning-subtle">
            <Card className="shadow border-0 rounded-4"
                style={{ width: "100%", maxWidth: "420px" }}
            >
                <Card.Body className="p-4 p-md-5">

                    <div className="text-center mb-4">
                        <h4 className="mt-1">{title}</h4>
                        <p className="pt-3 text-secondary">{subtitle}</p>
                    </div>

                    {children}
                </Card.Body>
            </Card>
        </Container>
    )
}

export default AuthLayout