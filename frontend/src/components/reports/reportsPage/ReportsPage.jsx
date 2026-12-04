import { BarChart } from "react-bootstrap-icons";
import OccupancyReport from "../occupancyReport/OccupancyReport";
import SalesReport from "../salesReport/SalesReport";

const ReportsPage = () => (
    <section className="px-3">
        <h1 className="h2 text-warning mb-4">
            <BarChart className="me-2" aria-hidden="true" />
            Reportes
        </h1>
        <SalesReport />
        <OccupancyReport />
    </section>
);

export default ReportsPage;
