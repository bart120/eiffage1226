import { IftaLabel } from "@primereact/ui/iftalabel";
import { InputPassword, type InputPasswordValueChangeEvent } from "@primereact/ui/inputpassword";
import { InputText } from "@primereact/ui/inputtext";
import { Label } from "@primereact/ui/label";
import { Button } from "@primereact/ui/button";
import { useState, type SubmitEvent } from "react";
import { useAuth } from "../../core/auth/useAuth";
import InputMail from "../../core/components/forms/InputMail";
import { isMail } from "../../core/validators";
import type { User } from "../../core/model/types";
import { Navigate, useLocation } from "react-router";
import { PATHS } from "../../core/routes/paths";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { login, user } = useAuth();
    const location = useLocation();

    if (user) {
        const state = location.state as { from?: string } | null;
        return <Navigate to={state?.from ?? PATHS.HOME

        } replace />;
    }


    const isFormValid = password != "" && email != "" && isMail(email);

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        //appel serveur
        const obj: User = { email: email, name: "Bob" };
        login(obj);
    };

    return (
        <>
            <h1>Connexion</h1>

            <form className="form" onSubmit={handleSubmit}>
                <InputMail label="Email" value={email} onChange={setEmail}
                    size={9} />
                <div className="flex flex-wrap justify-center">
                    <IftaLabel>
                        <InputPassword id="password"
                            value={password}
                            onValueChange={(e: InputPasswordValueChangeEvent) => setPassword(e.value ?? '')}
                        />
                        <Label htmlFor="password">Mot de passe</Label>

                    </IftaLabel>
                </div>
                <div className="flex flex-wrap justify-center">
                    <Button type="submit" disabled={!isFormValid}>Connexion</Button>
                </div>

            </form>
        </>
    )
}

export default Login;