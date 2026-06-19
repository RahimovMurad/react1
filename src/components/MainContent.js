import logo from "../logo.svg";
import { Card, CardBody } from "reactstrap";

export default function MainContent({ heading, subtitle }) {
  return (
    <Card className="content-card">
  <CardBody className="text-center">

    <img
      src={logo}
      alt="React Logo"
      width="220"
    />

    <h1>{heading}</h1>
    <h3>{subtitle}</h3>

  </CardBody>
</Card>
  );
}