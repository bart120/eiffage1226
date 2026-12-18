import type { ChargingStation } from '../model/ChargingStation';
import api from './api';
const URL = '/charging-stations';

export const getChargingStations = () => {

    return api.get(URL);
}