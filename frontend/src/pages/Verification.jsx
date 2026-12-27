import { Spinner } from "react-bootstrap"
import { useNavigate, useSearchParams } from "react-router-dom"
import { verifyEmail } from "../services/authService";
import { useEffect } from "react";

const Verification = () => {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const verifyUserEmail = async () => {
            const token = searchParams.get("token");

            if (!token) {
                navigate('/register/error', { replace: true });
                return;
            }

            try {
                const response = await verifyEmail(token);
                if (response.success) {
                    navigate("/", { replace: true })
                }
            } catch (error) {
                console.error(error.response?.data?.message);
                navigate('/register/error', { replace: true });
            }
        }
        verifyUserEmail();
    }, [searchParams, navigate])

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100">
            <Spinner animation="border" variant="primary" />
        </div>
    )
}

export default Verification