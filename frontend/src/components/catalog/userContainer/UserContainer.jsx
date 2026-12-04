import EntityGrid from "../../ui/entityGrid/EntityGrid";
import UserCard from "../userCard/UserCard";

const UserContainer = ({ users, onEdit, onDelete, onRestore }) => {
    const renderUser = (user) => (
        <UserCard
            id={user.id}
            name={user.name}
            email={user.email}
            role={user.role}
            isActive={user.isActive}
            onEdit={onEdit}
            onDelete={onDelete}
            onRestore={onRestore} />
    );

    return <EntityGrid items={users} renderItem={renderUser} />;
};

export default UserContainer;
