import { Card, CardBody } from "reactstrap";

export default function Sidebar({ title }) {
  return (
    <Card className="sidebar">
      <CardBody>

        <h2>{title}</h2>

        <hr />

        <p>Dummy Heading</p>

        <ul className="menu">
          <li>🏠 Home</li>
          <li>📁 About</li>
          <li>📄 Pages</li>
          <li>🖼 Portfolio</li>
          <li>❓ FAQ</li>
          <li>✉ Contact</li>
        </ul>

      </CardBody>
    </Card>
  );
}