import { Input } from "../Global/Input/index";
import { Button } from "../Global/Button";
import styles from "../LoginForm/style.module.scss";

export const LoginForm = () => {
    return (
        <>
            <div className={styles.login_form}>
                <h1>Login</h1>
                <Input name="email" type="email" label="E-mail" />

                <Input name="password" type="Password" label="passwword" />

                <div className={styles.registerandforgot}>
                    <span>Register</span>
                    <span>Forgot password</span>
                </div>

                <Button type="button" name="LOGIN" />
            </div>
        </>
    );
};
