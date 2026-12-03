import { useContext } from "react";
import { AuthContext } from "../components/services/auth/auth.context";
import EntityForm from "../components/ui/entityForm/EntityForm";
import { successToast } from "../components/ui/notifications";
import { changePassword, updateProfile } from "../api/authApi";
import { changePasswordFields, profileFields } from "../auth/authFields";
import { ROLE_LABELS } from "../auth/roles";

const emptyPasswordForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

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
        <section className="dashboard">
            <h1 className="section-title">👤 Mi perfil</h1>

            <p className="profile-summary">
                <strong>{user.email}</strong> · {ROLE_LABELS[user.role] ?? user.role}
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
                initialValues={emptyPasswordForm}
                onSubmit={handleChangePassword}
            />
        </section>
    );
};

export default Profile;
