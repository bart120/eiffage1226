import { ChevronDown } from "@primeicons/react";
import { Select, type SelectValueChangeEvent } from "@primereact/ui/select";
import { useTranslation } from "react-i18next";

const languages = [
    { label: 'English', value: 'en' },
    { label: 'Français', value: 'fr' }
];
function Language() {
    const { i18n } = useTranslation();

    return (
        <div className="flex justify-center">
            <Select.Root
                value={i18n.resolvedLanguage}
                onValueChange={(e: SelectValueChangeEvent) => i18n.changeLanguage(e.value as string)}
                options={languages}
                optionLabel="label"
                optionValue="value"
                className="w-full md:w-56"
            >
                <Select.Trigger>
                    <Select.Value placeholder="Select a language" />
                    <Select.Indicator>
                        <ChevronDown />
                    </Select.Indicator>
                </Select.Trigger>

                <Select.Portal>
                    <Select.Positioner>
                        <Select.Popup>
                            <Select.List />
                        </Select.Popup>
                    </Select.Positioner>
                </Select.Portal>
            </Select.Root>
        </div>
    );
}

export default Language;