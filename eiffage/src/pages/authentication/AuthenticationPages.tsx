import { useRoutes } from "react-router";
import NotFound from "../shared/NotFound";
import Login from "./Login";


function AuthenticationPages() {
    return useRoutes([
        { path: 'login', element: <Login /> },
        { path: "*", element: <NotFound /> }
    ])
}

export default AuthenticationPages;