import { Message } from "@primereact/ui/message";

function Alert({ children }: { children?: React.ReactNode }) {

    return (
        <>
            <Message.Root severity="warn">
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