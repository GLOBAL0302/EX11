import mongoose, { HydratedDocument, Model } from 'mongoose';
import { IUserFields } from '../types';
import { randomUUID } from 'crypto';
import bcrypt from 'bcrypt';

const SALT_WORK_FACTOR = 10;
const Schema = mongoose.Schema;

interface IUserMethods {
  comparePassword(password: string): Promise<boolean>;
  generateToken(): void;
}

type IUserModel = Model<IUserFields, {}, IUserMethods>;

const userSchema = new Schema<IUserFields, IUserModel, IUserMethods>({
  username: {
    type: String,
    required: [true, 'username is require'],
    validate: {
      validator: async function (this: HydratedDocument<IUserFields>, username: string): Promise<boolean> {
        if (!this.isModified('username')) return true;
        const user: HydratedDocument<IUserFields> | null = await User.findOne({ username });
        return !Boolean(user);
      },
      message: 'This user is already registered',
    },
  },
  password: {
    type: String,
    required: [true, 'password is require'],
  },
  displayName: {
    type: String,
    required: [true, 'Display name is required'],
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone Number is required'],
  },
  token: {
    type: String,
    required: true,
  },
});

userSchema.methods.generateToken = function () {
  this.token = randomUUID();
};

userSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

userSchema.set('toJSON', {
  transform: (_doc, ret: Partial<IUserFields>, options) => {
    delete ret.password;
    return ret;
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
  const hash = await bcrypt.hash(this.password, salt);
  this.password = hash;
  next();
});

export const User = mongoose.model<IUserFields, IUserModel>('user', userSchema);
