import React from 'react';

import type { IMarketItem } from '../../types';
import { apiUrl } from '../../GlobalConstant';
import {
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectUser } from '../User/usersSlice';
import { deleteMarketItemThunk, fetchMarketItemsThunk } from './itemThunks';
import { useNavigate } from 'react-router-dom';

interface Props {
  item: IMarketItem;
}

const MarketItem: React.FC<Props> = ({ item }) => {
  const [open, setOpen] = React.useState(false);
  const currentUser = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onCLickDelete = async () => {
    try {
      await dispatch(deleteMarketItemThunk(item._id)).unwrap();
      await dispatch(fetchMarketItemsThunk('all')).unwrap();
      handleClose();
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  let image;
  if (item.image) {
    image = apiUrl + '/' + item.image;
  }

  return (
    <Card sx={{ width: 200, border: 1 }}>
      <CardActionArea onClick={handleClickOpen}>
        <CardMedia sx={{ mx: 'auto', height: 200 }} component="img" image={image} alt="green iguana" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {item.title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {item.price}$
          </Typography>
        </CardContent>
      </CardActionArea>
      <div>
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">{'ADD information'}</DialogTitle>
          <DialogContent>
            <CardMedia
              sx={{ mx: 'auto', width: '40rem', height: '30rem' }}
              component="img"
              image={image}
              alt="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.description}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.price}$
              </Typography>
              <Typography gutterBottom variant="h5" component="div">
                {item.user.displayName}
              </Typography>
              <Typography gutterBottom variant="h5" component="div">
                {item.user.phoneNumber}
              </Typography>
            </CardContent>
            <DialogContentText id="alert-dialog-description"></DialogContentText>
          </DialogContent>
          <DialogActions>
            {item.user._id === currentUser?._id && (
              <Button variant="contained" color="error" onClick={onCLickDelete} autoFocus>
                Delete
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </div>
    </Card>
  );
};

export default MarketItem;
