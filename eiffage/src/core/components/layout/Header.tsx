import { Button } from "@primereact/ui/button";
import { Toolbar } from "@primereact/ui/toolbar";
import { NavLink } from "react-router/internal/react-server-client";
import { PATHS } from "../../routes/paths";
import { useTranslation } from "react-i18next";
import Language from "../Language";
import { useAuth } from "../../auth/useAuth";

function Header() {

    const { t } = useTranslation();

    console.log("render header");
    return (
        <Toolbar.Root
            className="@container"
            style={{ borderRadius: '3rem', padding: '0.75rem 1rem 0.75rem 1.5rem', background: 'var(--p-surface-900)', border: 'none' }}
        >
            <Toolbar.Start>
                <div className="flex items-center gap-1">
                    <i className="pi pi-prime text-xl" style={{ color: 'var(--p-primary-400)' }} />
                    <span className="font-bold text-lg ml-2" style={{ color: 'var(--p-surface-0)' }}>
                        Formation
                    </span>
                </div>
                <div className="ml-6 hidden @min-[620px]:flex gap-1">
                    <Button variant="text" size="small" className="text-surface-0! hover:bg-surface-700!"
                        to={PATHS.STATION_LIST} as={NavLink}>
                        {t("charging-station.title")}
                    </Button>
                    <Button variant="text" size="small" className="text-surface-0! hover:bg-surface-700!"
                        to={PATHS.STATION_ADD} as={NavLink}>
                        {t("charging-station.add")}
                    </Button>
                </div>
            </Toolbar.Start>
            <Toolbar.End>
                <div className="flex items-center gap-2">
                    <LogPanel />
                </div>
                <Language />
            </Toolbar.End>
        </Toolbar.Root>
    )
}

function LogPanel() {
    const { user, logout } = useAuth();
    console.log("render logpanel");
    return (user ? (
        <>
            <span className="text-surface-0">Bonjour {user.name}</span>
            <Button variant="text" size="small" className="text-surface-0! hover:bg-surface-700!"
                onClick={logout}>
                Se déconnecter
            </Button>
        </>
    ) : (
        <Button variant="text" size="small" className="text-surface-0! hover:bg-surface-700!"
            to={PATHS.LOGIN} as={NavLink}>
            Se connecter
        </Button>
    ));
}

export default Header;