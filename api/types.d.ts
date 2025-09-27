export interface IUserFields {
  _id: string;
  username: string;
  password: string;
  displayName: string;
  phoneNumber: string;
  token: string;
}

export interface IMarketItem {
  _id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  price: number;
  user: IUserFields;
}
