import EntityForm from "../../ui/entityForm/EntityForm";
import { genreFields } from "../genreFields";
import { initialGenreForm } from "./NewGenre.data";

const NewGenre = ({ onAddGenre }) => (
    <EntityForm
        title="Agregar nuevo género"
        submitLabel="Guardar género"
        fields={genreFields}
        initialValues={initialGenreForm}
        onSubmit={onAddGenre} />
);

export default NewGenre;
