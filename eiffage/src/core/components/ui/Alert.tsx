import { Message } from "@primereact/ui/message";

interface AlertProps {
    severity?: 'info' | 'warn' | 'error' | 'success';
    children?: React.ReactNode;
}

function Alert({ children, severity = 'warn' }: AlertProps) {

    return (
        <>
            <Message.Root severity={severity}>
                <Message.Content>
                    <Message.Icon />
                    <Message.Text>{children}</Message.Text>
                    <Message.Close></Message.Close>
                </Message.Content>
            </Message.Root>
        </>
    );
}

export default Alert;