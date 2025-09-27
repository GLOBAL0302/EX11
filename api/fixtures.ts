import mongoose from 'mongoose';
import config from './config';
import { User } from './models/User';
import { randomUUID } from 'crypto';
import Item from './models/Item';

const run = async () => {
  await mongoose.connect(config.mongoDB);
  const db = mongoose.connection;

  try {
    await db.dropCollection('users');
    await db.dropCollection('items');
  } catch (e) {
    console.log('Collection were not created');
  }

  const [Dona, Mika] = await User.create(
    {
      username: 'Dona',
      password: '123',
      displayName: 'Don',
      phoneNumber: '+131 12314 21412',
      token: randomUUID(),
    },
    {
      username: 'Mika',
      password: '123',
      displayName: 'Mik',
      phoneNumber: '+22 3232 121 3',
      token: randomUUID(),
    },
  );

  await Item.create(
    {
      title: 'Car 1',
      price: 200,
      image: 'fixtures/car1.jpg',
      user: Dona,
      description: 'Good Car',
      category: 'cars',
    },
    {
      title: 'PC1',
      price: 100,
      image: 'fixtures/pc1.jpg',
      user: Dona,
      description: 'Good PC',
      category: 'computers',
    },
    {
      title: 'CAR2',
      price: 400,
      image: 'fixtures/car2.jpeg',
      user: Mika,
      description: 'Excelletn Car2',
      category: 'cars',
    },
    {
      title: 'PC2',
      price: 500,
      image: 'fixtures/pc2.webp',
      user: Mika,
      description: 'Excelletn pcr2',
      category: 'computers',
    },
    {
      title: 'PC3',
      price: 900,
      image: 'fixtures/pc3.jpg',
      user: Mika,
      description: 'Excelletn pcr3',
      category: 'computers',
    },
  );

  await db.close();
};

run().catch((e) => console.error(e));
