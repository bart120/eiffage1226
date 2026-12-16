import { useRoutes } from "react-router";
import ChargingStationAdd from "./ChargingStationAdd";
//import ChargingStationList from "./ChargingStationList";
import NotFound from "../shared/NotFound";
import { lazy } from "react";

const ChargingStationList = lazy(() => import("./ChargingStationList"));

function ChargingStationPages() {

    return useRoutes([
        {
            path: "add",
            element: <ChargingStationAdd />
        },
        {
            path: "list",
            element: <ChargingStationList />
        },
        { path: "*", element: <NotFound /> }
    ]);
}

export default ChargingStationPages;