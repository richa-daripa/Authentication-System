import { useState } from "react";
import { Button, Container, Form, InputGroup } from "react-bootstrap"
import { MdNoEncryptionGmailerrorred } from "react-icons/md";
import { toast } from "react-toastify";
import { resendVerification } from "../services/authService";

const VerificationError = () => {
    const [usermail, setUsermail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response=await resendVerification(usermail.trim().toLowerCase());
            toast.success(response?.message);

        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to process your request. Please try again later.")
        } finally {
            setLoading(false);
            setUsermail("");
        }
    }

    return (
        <Container className="d-flex flex-column justify-content-center align-items-center min-vh-100">
            <MdNoEncryptionGmailerrorred className="text-secondary mb-3" size={190} />
            <h1>Your validation link has expired</h1>

            <Form onSubmit={handleSubmit} >
                <InputGroup className="mt-4" style={{ width: "500px" }}>
                    <Form.Control type="email" placeholder="Enter your email" value={usermail} required autoFocus
                        onChange={(e) => setUsermail(e.target.value)} />
                    <Button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Resend"}
                    </Button>
                </InputGroup>
            </Form>

        </Container>
    )
}

export default VerificationError