import { useParams } from "react-router";
import PurchaseView from "../purchaseView/PurchaseView";

const PurchasePage = () => {
    const { showtimeId } = useParams();

    return <PurchaseView key={showtimeId} showtimeId={showtimeId} />;
};

export default PurchasePage;
