import { Button, Form } from "react-bootstrap";
import { RiLockPasswordFill } from "react-icons/ri";
import AuthLayout from "../components/AuthLayout"
import { useState } from "react";
import Popup from "../components/Popup";

function PasswordReset() {
  const [step, setStep] = useState(1);
  const [showModal, setShowModal] = useState(true);

  return (
    <AuthLayout
      title={step === 1 ? "Forgot Password?" : "Create New Password"}
      subtitle={step === 1 ? "Enter your registered email address." : "Please create a new password and login again"}>

      <div className="d-flex align-items-center justify-content-center text-secondary my-4">
        <RiLockPasswordFill size={45} />
      </div>

      {
        step === 1 ?
          (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Email address</Form.Label>
                <Form.Control type="email"  required />
              </Form.Group>

              <Button type="submit" variant="success" className="w-100 fw-semibold">
                Submit
              </Button>
            </Form>
          )
          : (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">New password</Form.Label>
                <Form.Control type="password"  required />
              </Form.Group>

              <Button type="submit" variant="success" className="w-100 fw-semibold">
                Reset password
              </Button>
            </Form>
          )
      }
      <Popup showModal={showModal} setShowModal={setShowModal}/>
    </AuthLayout>
  )
}

export default PasswordReset