import { ProgressBar, Table } from "react-bootstrap";
import { formatTime } from "../../../utils/dates";
import { formatPercentage, occupancyVariant } from "./OccupancyTable.helpers";

const OccupancyTable = ({ report }) => (
    <Table responsive hover variant="dark" className="caption-top">
        <caption className="text-secondary">Ocupación por función</caption>
        <thead>
            <tr>
                <th scope="col">Hora</th>
                <th scope="col">Película</th>
                <th scope="col">Sala</th>
                <th scope="col" className="text-end">Vendidas</th>
                <th scope="col" className="occupancy-column">Ocupación</th>
            </tr>
        </thead>
        <tbody>
            {report.showtimes.map((showtime) => (
                <tr key={showtime.showtimeId}>
                    <td>{formatTime(showtime.startTime)}</td>
                    <th scope="row">{showtime.movieTitle}</th>
                    <td>{showtime.screenName}</td>
                    <td className="text-end">{showtime.soldSeats} / {showtime.totalSeats}</td>
                    <td>
                        <div className="d-flex align-items-center gap-2">
                            <ProgressBar
                                now={Math.min(showtime.occupancyPercentage, 100)}
                                variant={occupancyVariant(showtime.occupancyPercentage)}
                                className="flex-grow-1"
                                aria-hidden="true" />
                            <span>{formatPercentage(showtime.occupancyPercentage)}</span>
                        </div>
                    </td>
                </tr>
            ))}
        </tbody>
        <tfoot className="table-group-divider fw-bold">
            <tr>
                <th scope="row" colSpan={3} className="text-warning">Total del día</th>
                <td className="text-end text-warning">{report.soldSeats} / {report.totalSeats}</td>
                <td className="text-warning">{formatPercentage(report.occupancyPercentage)}</td>
            </tr>
        </tfoot>
    </Table>
);

export default OccupancyTable;
