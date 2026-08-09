import { Link } from "react-router"
import { Nav, Navbar } from "react-bootstrap"

const Header = () => {
  return (
    <header className="container">
        <Navbar className="yellotail">
            <Navbar.Brand as={Link} to="/">The Daily News</Navbar.Brand>
        </Navbar>
        <Nav>
            <Nav.Item>
                <Nav.Link as={Link} to="/">Home</Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link as={Link} to="/movies">Movies</Nav.Link>
            </Nav.Item>
        </Nav>

      </header>
  )
}

export default Header