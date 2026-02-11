import styles from "./style.module.scss";

interface iInputInterface {
    htmlFor?: string;
    label?: string;
    type?: string;
    name?: string;
    placeholder?: string;
}
export const Input = (data: iInputInterface) => {
    return (
        <>
            <div className={styles.container_input}>
                <label htmlFor={data.htmlFor}>{data.label}</label>
                <input
                    type={data.type}
                    name={data.name}
                    placeholder={data.placeholder}
                />
            </div>
        </>
    );
};
