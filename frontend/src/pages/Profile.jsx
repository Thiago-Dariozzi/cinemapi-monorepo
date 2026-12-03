import EntityForm from "../components/ui/entityForm/EntityForm";
import { successToast } from "../components/ui/notifications";
import { changePassword, updateProfile } from "../api/authApi";
import { changePasswordFields, profileFields } from "../auth/authFields";
import { ROLE_LABELS } from "../auth/roles";
import { updateSessionName } from "../auth/session";
import { useSession } from "../hooks/useSession";

const emptyPasswordForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

const Profile = () => {
    const session = useSession();

    const handleUpdateProfile = async (profile) => {
        await updateProfile(profile);
        updateSessionName(profile.name.trim());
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
                <strong>{session.email}</strong> · {ROLE_LABELS[session.role] ?? session.role}
            </p>

            <EntityForm
                title="Mis datos"
                submitLabel="Guardar cambios"
                fields={profileFields}
                initialValues={{ name: session.name }}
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
