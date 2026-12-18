import { useEffect, useState } from "react";
import type { Brand } from "../../core/model/ChargingStation";
import { getBrandById } from "../../core/serivces/brandsService";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../../core/redux/hook";
import { fetchBrandById } from "../../core/redux/brandsSlice";


function BrandName({ id }: { id: number }) {
    //const [brand, setBrand] = useState<Brand | null>(null);

    /*useEffect(() => {
        getBrandById(id).then(resp => setBrand(resp.data));
        console.log(`appel getbrandbyid avec: ${id}`);
    }, [id]);*/


    const dispatch = useDispatch();
    const brand = useAppSelector(state => state.brands.byId[id]);
    useEffect(() => {
        dispatch(fetchBrandById(id));
    }, [dispatch, id]);

    return (
        <p>{brand?.name ?? "Loading..."}</p>
    );
}

export default BrandName;