import { IftaLabel } from "@primereact/ui/iftalabel";
import { InputPassword } from "@primereact/ui/inputpassword";
import { InputText } from "@primereact/ui/inputtext";
import { Label } from "@primereact/ui/label";
import { Button } from "@primereact/ui/button";
import type { SubmitEvent } from "react";

function Login() {

    const isFormValid = false;

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

    };

    return (
        <>
            <h1>Connexion</h1>

            <form className="form" onSubmit={handleSubmit}>
                <div className="flex flex-wrap justify-center">
                    <IftaLabel>
                        <InputText id="username" />
                        <Label htmlFor="username">Mail</Label>
                    </IftaLabel>
                </div>
                <div className="flex flex-wrap justify-center">
                    <IftaLabel>
                        <InputPassword id="password" />
                        <Label htmlFor="password">Mot de passe</Label>
                    </IftaLabel>
                </div>
                <div className="flex flex-wrap justify-center">
                    <Button type="submit" disabled={false}>Connexion</Button>
                </div>
            </form>
        </>
    )
}

export default Login;