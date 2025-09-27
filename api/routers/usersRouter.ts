import express from 'express';
import { Error } from 'mongoose';
import { User } from '../models/User';
import { randomUUID } from 'crypto';

const usersRouter = express.Router();

usersRouter.post('/', async (req, res, next) => {
  try {
    const newUser = {
      username: req.body.username,
      password: req.body.password,
      displayName: req.body.displayName,
      phoneNumber: req.body.phoneNumber,
    };

    const user = new User(newUser);
    user.generateToken();
    await user.save();
    res.status(200).send({
      message: 'user is created',
      user,
    });
  } catch (error) {
    if (error instanceof Error.ValidationError) {
      res.status(400).send(error);
    }
    next(error);
  }
});

usersRouter.post('/sessions', async (req, res, next) => {
  try {
    if (!req.body.username) {
      res.status(400).send({ error: 'please input username' });
      return;
    }
    if (!req.body.password) {
      res.status(400).send({ error: 'Please input password' });
      return;
    }
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      res.status(400).send({ error: 'No such user' });
      return;
    }
    const isMatch = await user.comparePassword(req.body.password);
    if (!isMatch) {
      res.status(400).send({ error: 'Wrong password or user' });
      return;
    }
    user.generateToken();
    user.save();
    res.status(200).send({
      message: 'Password matched successfully',
      user,
    });
  } catch (error) {
    if (error instanceof Error.ValidationError) {
      res.status(400).send(error);
    }
    next(error);
  }
});

usersRouter.delete('/sessions', async (req, res, next) => {
  try {
    const token = req.get('Authorization');
    const success = { message: 'Success' };
    if (!token) return res.send(success);
    const user = await User.findOne({ token });
    if (!user) return res.send(success);
    user.token = randomUUID();
    user.save();
    return res.status(200).send(success);
  } catch (error) {
    return next(error);
  }
});
export default usersRouter;
