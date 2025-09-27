import React, { useState } from 'react';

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
import { useAppSelector } from '../../app/hooks';
import { selectUser } from '../User/usersSlice';

interface Props {
  item: IMarketItem;
}

const MarketItem: React.FC<Props> = ({ item }) => {
  const [open, setOpen] = React.useState(false);
  const currentUser = useAppSelector(selectUser);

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
            </CardContent>
            <DialogContentText id="alert-dialog-description"></DialogContentText>
          </DialogContent>
          <DialogActions>
            {item.user._id === currentUser?._id && (
              <Button variant="contained" color="error" onClick={handleClose} autoFocus>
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
