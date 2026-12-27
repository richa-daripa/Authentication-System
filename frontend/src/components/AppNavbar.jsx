import { Navbar, Container } from "react-bootstrap"
import { ToastContainer } from 'react-toastify';

const AppNavbar = () => {
  return (
    <>
      <Navbar className="bg-transparent" fixed="top" style={{ zIndex: 1050 }}>
        <Container>
          <Navbar.Brand className="text-success fw-bold fs-2">Eatzio</Navbar.Brand>
        </Container>
      </Navbar>
      <ToastContainer />
    </>
  )
}

export default AppNavbar