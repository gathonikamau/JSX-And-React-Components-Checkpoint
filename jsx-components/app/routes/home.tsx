import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";

import Name from "../components/name";
import Price from "../components/price";
import Description from "../components/description";
import Image from "../components/image";

const firstName = "Amy";

function App() {
  return (
    <Container className="mt-4 d-flex flex-column align-items-center">
      <h2 className="mt-3">Hello, {firstName ? firstName : "there!"}</h2>
      {/* PRODUCT CARD */}
      <Card style={{ width: "22rem", padding: "15px" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;
