import express from 'express';
import { Error } from 'mongoose';
import auth, { RequestWithUser } from '../middleware/auth';
import { imagesUpload } from '../middleware/multer';
import Item from '../models/Item';
import { IMarketItem } from '../types';
import { error } from 'console';

const itemsRouter = express.Router();

itemsRouter.get('/:categoryId', async (req, res, next) => {
  const { categoryId } = req.params;
  try {
    let filter = categoryId === 'all' ? {} : { category: categoryId };
    const items = await Item.find(filter).populate('user', 'displayName phoneNumber');
    res.status(200).send(items);
  } catch (error) {
    if (error instanceof Error.ValidationError) {
      res.status(400).send(error);
    }
    next(error);
  }
});

itemsRouter.post('/', auth, imagesUpload.single('image'), async (req, res, next) => {
  try {
    const user = (req as RequestWithUser).user;
    if (!req.body.title) {
      res.status(400).send({ error: 'Title is required' });
      return;
    }
    if (!req.body.price) {
      res.status(400).send({ error: 'price is required' });
      return;
    }
    if (req.body.price == 0) {
      res.status(400).send({ error: 'price is need to be more than 0' });
      return;
    }

    if (!req.body.description) {
      res.status(400).send({ error: 'description is required' });
      return;
    }
    if (!req.file) {
      res.status(400).send({ error: 'image is required' });
      return;
    }
    if (!req.body.category) {
      res.status(400).send({ error: 'category is required' });
      return;
    }
    const newItem = {
      user: user,
      title: req.body.title,
      price: Number(req.body.price),
      description: req.body.description,
      image: req.file ? 'images' + req.file.filename : null,
      category: req.body.category,
    };
    const item = new Item(newItem);
    await item.save();
    res.status(200).send({
      message: 'Item Added',
    });
  } catch (error) {
    if (error instanceof Error.ValidationError) {
      res.status(400).send(error);
    }
    next(error);
  }
});

itemsRouter.delete('/:itemId', auth, async (req, res, next) => {
  const user = (req as RequestWithUser).user;
  const { itemId } = req.params;
  const item = await Item.findOne<IMarketItem>({ _id: itemId });
  if (!item) {
    return;
  }
  const isPermitted = item.user.toString() === user._id.toString();
  if (!isPermitted) {
    res.status(403).send({ error: 'Not Permitted' });
  }
  await Item.deleteOne({ _id: itemId });
  res.status(200).send({ message: 'Item Deleted successfully' });
  try {
  } catch (error) {
    if (error instanceof Error.ValidationError) {
      res.status(400).send(error);
    }
    next(error);
  }
});

export default itemsRouter;
