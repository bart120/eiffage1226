import { useEffect, useState } from "react";
import type { Brand } from "../../core/model/ChargingStation";
import { getBrandById } from "../../core/serivces/brandsService";


function BrandName({ id }: { id: number }) {
    const [brand, setBrand] = useState<Brand | null>(null);

    useEffect(() => {
        getBrandById(id).then(resp => setBrand(resp.data));
        console.log(`appel getbrandbyid avec: ${id}`);
    }, [id]);

    return (
        <p>{brand?.name ?? "Loading..."}</p>
    );
}

export default BrandName;