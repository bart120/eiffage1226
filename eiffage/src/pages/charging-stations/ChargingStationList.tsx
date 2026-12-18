import { useEffect, useState } from "react";
import { getChargingStations } from "../../core/serivces/stationService";
import type { Brand, ChargingStation } from "../../core/model/ChargingStation";
import { getBrands } from "../../core/serivces/brandsService";
import BrandName from "./BrandName";


function ChargingStationList() {

    const [stations, setStations] = useState<ChargingStation[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);

    useEffect(() => { // eq OnInit angular
        Promise.all([getChargingStations(), getBrands()]).then(
            ([stationsResp, brandsResp]) => {
                setStations(stationsResp.data);
                setBrands(brandsResp.data);
            }

        )
        getChargingStations().then(resp => setStations(resp.data));
        getBrands().then(resp => console.log(resp.data));

    }, []);
    //console.log('stations', stations);
    const brandName = (brandId: number) => brands.find((brand) => brand.id === brandId)?.name;

    return (
        <div>
            <h1>Charging Station List</h1>
            {stations.map(station => (
                <div key={station.id}>
                    <h2>{station.name}</h2>
                    <p>{station.location}</p>
                    <p>{brandName(station.brand.id)}</p>
                    <p><BrandName id={station.brand.id} /></p>
                </div>
            ))}
        </div>
    )
}

export default ChargingStationList;