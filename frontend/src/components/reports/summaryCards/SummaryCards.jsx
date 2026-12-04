import { Card, Col, Row } from "react-bootstrap";
import { formatMoney } from "../../../utils/money";

const formatCount = (value) => value.toLocaleString("es-AR");

const SummaryCards = ({ report }) => {
    const cards = [
        { label: "Entradas vendidas", value: formatCount(report.ticketsSold), detail: `${formatCount(report.purchases)} compras` },
        { label: "Recaudación total", value: formatMoney(report.totalRevenue), detail: `Entradas: ${formatMoney(report.ticketRevenue)}`, highlight: true },
        { label: "Cargos cobrados", value: formatMoney(report.feesCollected), detail: "Cargo por servicio" },
        { label: "Entradas canceladas", value: formatCount(report.ticketsCancelled), detail: "De compras del período" },
    ];

    return (
        <Row xs={1} sm={2} xl={4} className="g-3 mb-4">
            {cards.map((card) => (
                <Col key={card.label}>
                    <Card className={`h-100 shadow ${card.highlight ? "border-warning" : ""}`} data-bs-theme="dark">
                        <Card.Body>
                            <Card.Subtitle className="text-secondary small text-uppercase">{card.label}</Card.Subtitle>
                            <Card.Title as="p" className={`fs-3 fw-bold my-2 ${card.highlight ? "text-warning" : ""}`}>
                                {card.value}
                            </Card.Title>
                            <Card.Text className="text-secondary small">{card.detail}</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default SummaryCards;
