import { Route, Routes } from "react-router";
import NotFound from "../../pages/shared/NotFound";
import Layout from "../components/layout/Layout";
import Home from "../../pages/shared/Home";
import ChargingStationPages from "../../pages/cars/ChargingStationPages";
import { Suspense } from "react";
import Loader from "../components/ui/Loader";

function MainRoutes() {
    return (
        <Suspense fallback={<Loader />}>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="charging-station/*" element={<ChargingStationPages />} />


                    <Route path="auth/login" element={<Home />} />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </Suspense>
    )
}

export default MainRoutes;