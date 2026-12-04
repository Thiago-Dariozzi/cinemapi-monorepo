import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { Search } from "react-bootstrap-icons";

const UserSearch = ({ search, onSearch }) => {
    const [text, setText] = useState(search);

    const handleTextChange = (event) => setText(event.target.value);

    const handleSubmit = (event) => {
        event.preventDefault();
        onSearch(text.trim());
    };

    const handleClear = () => {
        setText("");
        onSearch("");
    };

    return (
        <Form role="search" className="mb-4" data-bs-theme="dark" onSubmit={handleSubmit}>
            <Row className="g-2 align-items-end">
                <Col xs={12} md>
                    <Form.Group controlId="user-search">
                        <Form.Label>Buscar por nombre o email</Form.Label>
                        <Form.Control
                            type="search"
                            value={text}
                            onChange={handleTextChange}
                            placeholder="Ej: ana, @gmail.com" />
                    </Form.Group>
                </Col>
                <Col xs="auto">
                    <Button type="submit" variant="warning">
                        <Search className="me-2" aria-hidden="true" />
                        Buscar
                    </Button>
                </Col>
                {search && (
                    <Col xs="auto">
                        <Button variant="secondary" onClick={handleClear}>Limpiar</Button>
                    </Col>
                )}
            </Row>
        </Form>
    );
};

export default UserSearch;
