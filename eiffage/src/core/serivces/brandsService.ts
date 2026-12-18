import api from './api';
import type { Brand } from '../model/ChargingStation';
import type { AxiosResponse } from 'axios';
const URL = '/brands';

export const getBrandById = (id: number): Promise<AxiosResponse<Brand>> => {
    return api.get<Brand>(`${URL}/${id}`);
}

export const getBrands = () => {
    return api.get<Brand[]>(URL);
}