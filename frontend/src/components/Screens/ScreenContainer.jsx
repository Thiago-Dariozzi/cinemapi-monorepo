import EntityGrid from "../ui/entityGrid/EntityGrid";
import ScreenCard from "./ScreenCard";

const ScreenContainer = ({ screens, onDeleteScreen, onEditScreen }) => (
    <EntityGrid
        items={screens}
        renderItem={(screen) => (
            <ScreenCard
                id={screen.id}
                name={screen.name}
                rows={screen.rows}
                seatsPerRow={screen.seatsPerRow}
                isActive={screen.isActive}
                onDelete={onDeleteScreen}
                onEdit={onEditScreen}
            />
        )}
    />
);

export default ScreenContainer;
