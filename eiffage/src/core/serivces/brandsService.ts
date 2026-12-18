import api from './api';
import type { Brand } from '../model/ChargingStation';
const URL = '/brands';

export const getBrandById = (id: number) => {
    return api.get<Brand>(`${URL}/${id}`);
}

export const getBrands = () => {
    return api.get<Brand[]>(URL);
}