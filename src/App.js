import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'reactstrap';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import MainContent from './components/MainContent';
import './App.css';



function App() {

  const title = "Bootstrap Sidebar";
  const heading = "Reactstrap";
  const subtitle = "Responsive Sidebar Template";

  return (
    <Container fluid>
      <Row>
        <Col md="2">
          <Sidebar title={title}/>
        </Col>

        <Col md="10">
          <Topbar />
          <MainContent
            heading={heading}
            subtitle={subtitle}
          />
        </Col>
      </Row>
    </Container>
  );
}

export default App;