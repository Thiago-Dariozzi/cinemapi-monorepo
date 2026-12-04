import EntityForm from "../../ui/entityForm/EntityForm";
import { createUserFields } from "../userFields";
import { initialUserForm } from "./NewUser.data";

const NewUser = ({ title, role, onAddUser }) => {
    const handleSubmit = (values) => onAddUser({ ...values, role });

    return (
        <EntityForm
            title={title}
            submitLabel="Guardar usuario"
            submittingLabel="Guardando..."
            fields={createUserFields}
            initialValues={initialUserForm}
            onSubmit={handleSubmit} />
    );
};

export default NewUser;
