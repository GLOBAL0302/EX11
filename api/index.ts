import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';
import usersRouter from './routers/usersRouter';


const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use("/users", usersRouter)


const run = async () => {
  await mongoose.connect(config.mongoDB);

  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });

  process.on('exit', () => {
    mongoose.disconnect();
  });
};

run().catch((e) => console.error(e));