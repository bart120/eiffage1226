import { createAsyncThunk, createSlice, createSlice } from "@reduxjs/toolkit";
import type { Brand } from "../model/ChargingStation";
import { getBrandById } from "../serivces/brandsService";

type loadStatus = 'idle' | 'loading' | 'succeeded' | 'error';

export interface BrandState {
    byId: Record<number, Brand>;
    status: Record<number, loadStatus>;
}

const initialState: BrandState = {
    byId: {},
    status: {}
};

export const fetchBrandId = createAsyncThunk<Brand, number>(
    'brands/fetchById',
    async (id: number) => (await getBrandById(id)).data,
    {
        condition: (id, { getState }) => {
            const status = (getState() as { brands: BrandState }).brands.status[id];
            return status !== 'loading' && status !== 'succeeded';
        }
    }
);


const brandSlice = createSlice({
    name: 'brands',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBrandId.pending, (state, action) => {
                state.status[action.meta.arg] = 'loading';
            })
            .addCase(fetchBrandId.fulfilled, (state, action) => {
                state.byId[action.meta.arg] = action.payload;
                state.status[action.meta.arg] = 'succeeded';
            })
            .addCase(fetchBrandId.rejected, (state, action) => {
                state.status[action.meta.arg] = 'error';
            });
    }
});
export default brandSlice.reducer;

