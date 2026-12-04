import EntityForm from "../../ui/entityForm/EntityForm";
import { feeFields } from "../feeFields";
import { initialFeeForm } from "./NewFee.data";

const NewFee = ({ onAddFee }) => (
    <EntityForm
        title="Agregar nuevo cargo"
        submitLabel="Guardar cargo"
        submittingLabel="Guardando..."
        fields={feeFields}
        initialValues={initialFeeForm}
        onSubmit={onAddFee} />
);

export default NewFee;
