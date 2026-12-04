import EntityForm from "../../ui/entityForm/EntityForm";
import { screenFields } from "../screenFields";
import { initialScreenForm } from "./NewScreen.data";

const NewScreen = ({ onAddScreen }) => (
    <EntityForm
        title="Agregar nueva sala"
        submitLabel="Guardar sala"
        fields={screenFields}
        initialValues={initialScreenForm}
        onSubmit={onAddScreen} />
);

export default NewScreen;
