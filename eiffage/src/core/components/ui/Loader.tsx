import { ProgressSpinner } from "@primereact/ui/progressspinner";

function Loader() {
    return (
        <div className="flex justify-center">
            <ProgressSpinner.Root aria-label="Loading">
                <ProgressSpinner.Track />
                <ProgressSpinner.Range />
            </ProgressSpinner.Root>
        </div>
    );
}

export default Loader;