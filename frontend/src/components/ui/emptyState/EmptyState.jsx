const EmptyState = ({ title, children }) => (
    <div className="text-center text-secondary py-5">
        <p className="fs-5 text-light">{title}</p>
        {children}
    </div>
);

export default EmptyState;
