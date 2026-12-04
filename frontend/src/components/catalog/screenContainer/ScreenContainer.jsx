import EntityGrid from "../../ui/entityGrid/EntityGrid";
import ScreenCard from "../screenCard/ScreenCard";

const ScreenContainer = ({ screens, onEdit, onDelete }) => {
    const renderScreen = (screen) => (
        <ScreenCard
            id={screen.id}
            name={screen.name}
            rows={screen.rows}
            seatsPerRow={screen.seatsPerRow}
            onEdit={onEdit}
            onDelete={onDelete} />
    );

    return <EntityGrid items={screens} renderItem={renderScreen} />;
};

export default ScreenContainer;
