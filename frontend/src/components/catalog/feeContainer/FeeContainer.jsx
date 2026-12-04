import EntityGrid from "../../ui/entityGrid/EntityGrid";
import FeeCard from "../feeCard/FeeCard";

const FeeContainer = ({ fees, onEdit, onDelete }) => {
    const renderFee = (fee) => (
        <FeeCard
            id={fee.id}
            name={fee.name}
            percentage={fee.percentage}
            fixedAmount={fee.fixedAmount}
            isCurrent={fee.isCurrent}
            onEdit={onEdit}
            onDelete={onDelete} />
    );

    return <EntityGrid items={fees} renderItem={renderFee} />;
};

export default FeeContainer;
