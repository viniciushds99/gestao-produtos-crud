import { useLoginModel } from "./model";
import { LoginView } from "./view";

export const Login = () => {
    const methods = useLoginModel();

    return <LoginView {...methods} />;
}