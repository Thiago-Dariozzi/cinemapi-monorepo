import { Card, Col, Container, Row } from "react-bootstrap";
import { Film } from "react-bootstrap-icons";

const AuthContainer = ({ children }) => (
    <Container as="main" className="min-vh-100 d-flex align-items-center py-4">
        <Row className="w-100 justify-content-center mx-0">
            <Col xs={12} sm={10} md={7} lg={5} xl={4}>
                <Card className="shadow" data-bs-theme="dark">
                    <Card.Body className="p-4">
                        <p className="h4 text-center text-warning mb-4">
                            <Film className="me-2" aria-hidden="true" />
                            CinemAPI
                        </p>
                        {children}
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    </Container>
);

export default AuthContainer;
