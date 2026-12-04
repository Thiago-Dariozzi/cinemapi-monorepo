import { useContext } from "react";
import { PersonCircle } from "react-bootstrap-icons";
import { changePassword, updateProfile } from "../../../api/authApi";
import { changePasswordFields, profileFields } from "../../../auth/authFields";
import { ROLE_LABELS } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";
import EntityForm from "../../ui/entityForm/EntityForm";
import { successToast } from "../../ui/notifications";
import { EMPTY_PASSWORD_FORM } from "./Profile.data";

const Profile = () => {
    const { user, handleUserNameChange } = useContext(AuthContext);

    const handleUpdateProfile = async (profile) => {
        await updateProfile(profile);
        handleUserNameChange(profile.name.trim());
        successToast("Tus datos se actualizaron.");
    };

    const handleChangePassword = async (passwords) => {
        await changePassword(passwords);
        successToast("La contraseña se cambió correctamente.");
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <PersonCircle className="me-2" aria-hidden="true" />
                Mi perfil
            </h1>

            <p className="text-center text-secondary mb-4">
                <strong className="text-light">{user.email}</strong> · {ROLE_LABELS[user.role] ?? user.role}
            </p>

            <EntityForm
                title="Mis datos"
                submitLabel="Guardar cambios"
                fields={profileFields}
                initialValues={{ name: user.name }}
                resetOnSuccess={false}
                onSubmit={handleUpdateProfile}
            />

            <EntityForm
                title="Cambiar contraseña"
                submitLabel="Cambiar contraseña"
                fields={changePasswordFields}
                initialValues={EMPTY_PASSWORD_FORM}
                onSubmit={handleChangePassword}
            />
        </section>
    );
};

export default Profile;
