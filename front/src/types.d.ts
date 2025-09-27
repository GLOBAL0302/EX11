export interface IMarketItem {
  _id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  price: number;
  user: IUser;
}

export interface IMarketItemMutation {
  title: string;
  description: string;
  image: File | null;
  category: string;
  price: string;
}

export interface IUser {
  _id: string;
  username: string;
  displayName: string;
  phoneNumber: string;
  token: string;
}

export interface ISigninMutation {
  username: string;
  password: string;
  displayName: string;
  phoneNumber: string;
}

export interface ILoginMutation {
  username: string;
  password: string;
}

export interface RegisterResponse {
  user: IUser;
  message: string;
}

export interface ValidationError {
  errors: {
    [key: string]: {
      name: string;
      message: string;
    };
  };
  message: string;
  name: string;
  _message: string;
}

export interface IGlobalError {
  error: string;
}
