import { Button, Container, Form, InputGroup } from "react-bootstrap"
import { MdNoEncryptionGmailerrorred } from "react-icons/md";

const VerificationError = () => {
    return (
        <Container className="d-flex flex-column justify-content-center align-items-center min-vh-100">
            <MdNoEncryptionGmailerrorred className="text-secondary mb-3" size={190} />
            <h1>Your validation link has expired</h1>

            <InputGroup className="mt-4 w-50">
                <Form.Control placeholder="Enter your email" autoFocus/>
                <Button >
                    Resend
                </Button>
            </InputGroup>
            
        </Container>
    )
}

export default VerificationError