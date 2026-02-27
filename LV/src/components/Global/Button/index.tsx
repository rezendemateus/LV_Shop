import styles from "./style.module.scss";

interface iButtonInterface {
    type?: "submit" | "reset" | "button" | undefined;
    name?: string;
}

export const Button = (data: iButtonInterface) => {
    return (
        <>
            <button className={styles.button} type={data.type}>
                {data.name}
            </button>
        </>
    );
};
