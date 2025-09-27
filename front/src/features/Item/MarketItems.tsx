import { useParams } from 'react-router-dom';
import SideNavigation from '../../components/SideNavigation/SideNavigation';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useCallback, useEffect } from 'react';
import { selectFetchingMarketItems, selectMarketItem } from './ItemSlice';
import { fetchMarketItemsThunk } from './itemThunks';
import MarketItem from './MarketItem';
import { CircularProgress } from '@mui/material';

const MarketItems = () => {
  let { categoryId } = useParams();
  if (categoryId == undefined) {
    categoryId = 'all';
  }
  const allMarketItems = useAppSelector(selectMarketItem);
  const dispatch = useAppDispatch();
  const allItems = useAppSelector(selectMarketItem);
  const fetchingItems = useAppSelector(selectFetchingMarketItems);

  const fethchAllMarketItem = useCallback(() => {
    try {
      dispatch(fetchMarketItemsThunk(categoryId)).unwrap();
    } catch (error) {
      console.error(error);
    }
  }, [categoryId]);

  useEffect(() => {
    void fethchAllMarketItem();
  }, [categoryId, fethchAllMarketItem]);
  return (
    <div className="flex">
      <SideNavigation />
      <div className="flex gap-5">
        {fetchingItems ? (
          <CircularProgress />
        ) : (
          <>
            {allItems.map((item) => (
              <MarketItem key={item._id} item={item} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default MarketItems;
