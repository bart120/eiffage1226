import { IftaLabel } from "@primereact/ui/iftalabel";
import { InputText } from "@primereact/ui/inputtext";
import { Label } from "@primereact/ui/label";
import type { ChangeEvent } from "react";
import { isMail } from "../../validators";
import { Message } from "@primereact/ui/message";

interface InputMailProps extends Omit<React.ComponentProps<typeof InputText>, 'value' | 'onChange'> {
    label?: string;
    value: string;
    onChange: (value: string) => void;
}


function InputMail({ label, value, onChange, ...rest }: InputMailProps) {

    const showError = value !== '' && !isMail(value);

    return (
        <div className="flex flex-wrap justify-center">
            <IftaLabel>
                <InputText id="username"
                    {...rest}
                    value={value}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
                    invalid={showError}
                    aria-invalid={showError}

                />
                <Label htmlFor="username">{label ?? 'Mail'}</Label>
            </IftaLabel>
            {showError && <Message.Root severity="warn">
                <Message.Content>
                    <Message.Icon />
                    <Message.Text>Email invalide</Message.Text>
                    <Message.Close></Message.Close>
                </Message.Content>
            </Message.Root>}
        </div>
    );
}

export default InputMail;