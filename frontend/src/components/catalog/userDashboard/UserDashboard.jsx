import { useCallback, useState } from "react";
import { addUser, deleteUser, getAllUsers, reactivateUser, updateUser } from "../../../api/userApi";
import { useEntityCrud } from "../../../hooks/useEntityCrud";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import NewUser from "../newUser/NewUser";
import UserContainer from "../userContainer/UserContainer";
import UserSearch from "../userSearch/UserSearch";
import { USER_TEXTS } from "./UserDashboard.data";

const UserDashboard = ({ role }) => {
    const [search, setSearch] = useState("");
    const fetchUsers = useCallback(() => getAllUsers(role, search), [role, search]);
    const { Icon, ...texts } = USER_TEXTS[role];

    const {
        list: users,
        loading: isLoading,
        refreshing: isRefreshing,
        error,
        reload,
        handleAdd,
        handleUpdate,
        handleDelete,
        handleRestore,
    } = useEntityCrud({
        fetchAll: fetchUsers,
        addFn: addUser,
        updateFn: updateUser,
        deleteFn: deleteUser,
        restoreFn: reactivateUser,
        messages: {
            fetchError: texts.fetchError,
            addSuccess: "Usuario creado correctamente",
            updateSuccess: "Usuario actualizado correctamente",
            deleteSuccess: "Usuario dado de baja",
            restoreSuccess: "Usuario reactivado",
        },
        softDelete: true,
        reloadAfterMutation: true,
    });

    const renderUsers = () => {
        if (isLoading || (isRefreshing && error)) return <LoadingState message={texts.loading} />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (users.length === 0 && search) {
            return <EmptyState title={`Nadie coincide con "${search}".`}>Probá con otro nombre o email.</EmptyState>;
        }
        if (users.length === 0) {
            return <EmptyState title={texts.empty}>Creá el primero con el formulario de arriba.</EmptyState>;
        }
        return (
            <UserContainer
                users={users}
                onEdit={handleUpdate}
                onDelete={handleDelete}
                onRestore={handleRestore} />
        );
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <Icon className="me-2" aria-hidden="true" />
                {texts.page}
            </h1>
            <NewUser title={texts.form} role={role} onAddUser={handleAdd} />
            <UserSearch search={search} onSearch={setSearch} />
            {renderUsers()}
        </section>
    );
};

export default UserDashboard;
