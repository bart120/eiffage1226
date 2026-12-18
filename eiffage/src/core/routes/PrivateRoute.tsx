import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth/useAuth";

function PrivateRoute() {

    const { user } = useAuth();
    const { pathname } = useLocation();

    return user ?
        (<Outlet />) :
        (<Navigate to="/auth/login" replace state={{ from: pathname }} />);
}

export default PrivateRoute;