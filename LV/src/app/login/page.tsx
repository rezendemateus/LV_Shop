import styles from "./style.module.scss";
import difusor from "../../assets/img/difusor.jpg";
import { LoginForm } from "../../components/LoginForm";

export default function Login() {
    return (
        <>
            <div className={styles.login_container}>
                <img src={difusor} alt="difusor de ambiente" />
                <LoginForm />
            </div>
        </>
    );
}
