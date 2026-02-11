import { Input } from "../Global/Input/index";
import styles from "../LoginForm/style.module.scss";

export const LoginForm = () => {
    return (
        <>
            <div className={styles.login_form}>
                <Input name="email" type="email" label="E-mail" />
            </div>
        </>
    );
};
