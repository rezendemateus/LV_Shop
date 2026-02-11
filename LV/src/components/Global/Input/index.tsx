export const input = ({ htmlFor, name, label, type, placeholder }) => {
    return (
        <>
            <label htmlFor={htmlFor}>{label}</label>
            <input type={type} name={name} placeholder={placeholder} />
        </>
    );
};
