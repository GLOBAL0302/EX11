import { createAsyncThunk } from '@reduxjs/toolkit';
import { isAxiosError } from 'axios';
import { axiosApi } from '../../axiosApi';
import type { RootState } from '../../app/app';
import type {
  IGlobalError,
  ILoginMutation,
  ISigninMutation,
  IUser,
  RegisterResponse,
  ValidationError,
} from '../../types';

export const signinThunk = createAsyncThunk<RegisterResponse, ISigninMutation, { rejectValue: ValidationError }>(
  'user/signin',
  async (userMutation, { rejectWithValue }) => {
    try {
      const { data } = await axiosApi.post('/users', userMutation);
      return data;
    } catch (e) {
      if (isAxiosError(e) && e.response && e.response.status === 400) {
        console.log(e);
        return rejectWithValue(e.response.data);
      }
      throw e;
    }
  },
);

export const loginThunk = createAsyncThunk<IUser, ILoginMutation, { rejectValue: IGlobalError }>(
  'user/login',
  async (userMutation, { rejectWithValue }) => {
    try {
      const { data } = await axiosApi.post('/users/sessions', userMutation);
      return data.user;
    } catch (e) {
      if (isAxiosError(e) && e.response && e.response.status === 400) {
        return rejectWithValue(e.response.data);
      }
      throw e;
    }
  },
);

export const logOutThunk = createAsyncThunk<void, void, { state: RootState }>('user/logOut', async (_, thunkApi) => {
  const token = thunkApi.getState().user.user?.token;
  (await axiosApi.delete('/users/sessions'), { headers: { Authorization: token } });
});
