import {
  Navbar,
  Nav,
  NavItem,
  NavLink,
  Button
} from "reactstrap";

export default function Topbar() {
  return (
    <Navbar className="navbar-custom">

      <Button color="info">
        ☰
      </Button>

      <Nav className="ms-auto">
        <NavItem>
          <NavLink href="#">Page 1</NavLink>
        </NavItem>

        <NavItem>
          <NavLink href="#">Page 2</NavLink>
        </NavItem>

        <NavItem>
          <NavLink href="#">Page 3</NavLink>
        </NavItem>

        <NavItem>
          <NavLink href="#">Page 4</NavLink>
        </NavItem>
      </Nav>

    </Navbar>
  );
}