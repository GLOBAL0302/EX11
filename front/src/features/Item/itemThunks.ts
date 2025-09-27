import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';

import type { RootState } from '../../app/app';
import { isAxiosError } from 'axios';
import type { IGlobalError, IMarketItem, IMarketItemMutation } from '../../types';

export const fetchMarketItemsThunk = createAsyncThunk<IMarketItem[], string>(
  'items/fetchMarketItemsThunk',
  async (categoryId) => {
    const { data } = await axiosApi.get<IMarketItem[]>(`/items/${categoryId}`);
    return data;
  },
);

export const submitMarketItemThunk = createAsyncThunk<
  void,
  IMarketItemMutation,
  { rejectValue: IGlobalError; state: RootState }
>('items/submitMarketItemThunk', async (postMutation, thunkApi) => {
  const postData = new FormData();
  const keys = Object.keys(postMutation) as (keyof IMarketItemMutation)[];
  keys.forEach((key) => {
    const value = postMutation[key];
    if (value !== null) {
      postData.append(key, value);
    }
  });
  try {
    const token = thunkApi.getState().user.user?.token;
    await axiosApi.post('/items', postData, { headers: { Authorization: token } });
  } catch (error) {
    if (isAxiosError(error) && error.response && error.response.status === 400) {
      return thunkApi.rejectWithValue(error.response.data);
    }
    throw error;
  }
});

export const deleteMarketItemThunk = createAsyncThunk<void, string, { state: RootState }>(
  'items/deleteMarketItemThunk',
  async (itemId, thunkApi) => {
    const token = thunkApi.getState().user.user?.token;
    const { data } = await axiosApi.delete(`/items/${itemId}`, { headers: { Authorization: token } });
    return data;
  },
);
