import { useRegisterModel } from "./model";
import { RegisterView } from "./view";

export const Register = () => {
    const methods = useRegisterModel();
    return <RegisterView {...methods} />;
}