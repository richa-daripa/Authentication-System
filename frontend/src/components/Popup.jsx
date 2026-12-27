import { Button, Modal } from "react-bootstrap"
import { Form } from "react-bootstrap"
import { Link } from "react-router-dom";

const Popup = ({ showModal, setShowModal }) => {

    const handleClose = () => {
        setShowModal(false);
    }

    return (
        <Modal show={showModal} onHide={handleClose} aria-labelledby="contained-modal-title-vcenter" centered>
            <Modal.Header className="border-0" closeButton>
                <Modal.Title>Verify it's you</Modal.Title>
            </Modal.Header>
            <Modal.Body >
                <p className="text-muted pb-3">
                    Enter the 6-digit code sent to your email to confirm this action.
                </p>
                <Form>
                    <Form.Group className="mb-3" >
                        <Form.Label className="fw-semibold">Verification code</Form.Label>
                        <Form.Control type="text" inputMode="numeric" maxLength={6} autoFocus />
                    </Form.Group>
                </Form>

                <div className=" mt-4">
                    <span className="text-muted">
                        Didn't receive the code?{" "}
                    </span>

                    <Link to="" className="fw-semibold text-decoration-none ">
                        Resend code
                    </Link>
                </div>

            </Modal.Body>
            <Modal.Footer className="border-0">
                <Button variant="outline-light" className="text-secondary">
                    Cancel
                </Button>
                <Button variant="primary" className="border-rounded rounded-4">
                    Verify
                </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default Popup