import EntityGrid from "../../ui/entityGrid/EntityGrid";
import PurchaseCard from "../purchaseCard/PurchaseCard";

const PurchaseList = ({ purchases, showCustomer, cancelHint, onCancel }) => (
    <EntityGrid
        items={purchases}
        renderItem={(purchase) => (
            <PurchaseCard
                purchase={purchase}
                showCustomer={showCustomer}
                cancelHint={cancelHint}
                onCancel={onCancel}
            />
        )}
    />
);

export default PurchaseList;
