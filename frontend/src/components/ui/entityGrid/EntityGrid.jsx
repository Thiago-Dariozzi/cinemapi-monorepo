import { Col, Row } from "react-bootstrap";

const EntityGrid = ({ items, renderItem }) => {
    const columns = items.map((item) => (
        <Col key={item.id}>
            {renderItem(item)}
        </Col>
    ));

    return (
        <Row xs={1} md={2} xl={3} className="g-4 py-3">
            {columns}
        </Row>
    );
};

export default EntityGrid;
