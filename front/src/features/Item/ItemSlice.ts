import { createSlice } from '@reduxjs/toolkit';
import type { IGlobalError, IMarketItem } from '../../types';
import { fetchMarketItemsThunk, submitMarketItemThunk } from './itemThunks';

interface initialStateInterface {
  marketItems: IMarketItem[];
  fetchingMarketItems: boolean;
  submittingMarketItems: boolean;
  postResponseError: IGlobalError | null;
}
const initialState: initialStateInterface = {
  marketItems: [],
  fetchingMarketItems: false,
  submittingMarketItems: false,
  postResponseError: null,
};
const marketItemSlice = createSlice({
  name: 'marketItem',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketItemsThunk.pending, (state) => {
        state.fetchingMarketItems = true;
      })
      .addCase(fetchMarketItemsThunk.fulfilled, (state, { payload }) => {
        state.fetchingMarketItems = false;
        state.marketItems = payload;
      })
      .addCase(fetchMarketItemsThunk.rejected, (state) => {
        state.fetchingMarketItems = false;
      });
    builder

      .addCase(submitMarketItemThunk.pending, (state) => {
        state.submittingMarketItems = true;
      })
      .addCase(submitMarketItemThunk.fulfilled, (state) => {
        state.submittingMarketItems = false;
      })
      .addCase(submitMarketItemThunk.rejected, (state, { payload: error }) => {
        state.submittingMarketItems = false;
        state.postResponseError = error || null;
      });
  },
  selectors: {
    selectMarketItem: (state) => state.marketItems,
    selectFetchingMarketItems: (state) => state.fetchingMarketItems,
    selectSubmittingMarketItems: (state) => state.submittingMarketItems,
    selectPostResponseError: (state) => state.postResponseError,
  },
});

export const marketItem = marketItemSlice.reducer;
export const { selectMarketItem, selectFetchingMarketItems, selectPostResponseError, selectSubmittingMarketItems } =
  marketItemSlice.selectors;
